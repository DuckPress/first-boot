(()=>{var le={ember2:{type:"cpu",name:"Ember 2",price:80,level:1,socket:"E1",speed:75,watts:55},ember3:{type:"cpu",name:"Ember 3",price:110,level:1,socket:"E1",speed:95,watts:65},ember5:{type:"cpu",name:"Ember 5",price:190,level:2,socket:"E1",speed:150,watts:105},ember5x:{type:"cpu",name:"Ember 5X",price:235,level:3,socket:"E1",speed:165,watts:110},ember7:{type:"cpu",name:"Ember 7",price:290,level:4,socket:"E1",speed:185,watts:125},volt3:{type:"cpu",name:"Volt 3",price:175,level:3,socket:"V2",speed:140,watts:65},volt5:{type:"cpu",name:"Volt 5",price:240,level:3,socket:"V2",speed:170,watts:95},volt7:{type:"cpu",name:"Volt 7",price:380,level:5,socket:"V2",speed:210,watts:120},volt7c:{type:"cpu",name:"Volt 7 Cool",price:410,level:6,socket:"V2",speed:200,watts:75},volt9:{type:"cpu",name:"Volt 9",price:560,level:7,socket:"V2",speed:250,watts:170},volt9x:{type:"cpu",name:"Volt 9X",price:760,level:9,socket:"V2",speed:290,watts:190},moss:{type:"board",name:"Moss E1",price:70,level:1,socket:"E1",ram:"DDR4",fans:1,rgb:0,argb:0,short:!0,tones:["green","blue"],about:"office board"},slate:{type:"board",name:"Slate E1",price:90,level:1,socket:"E1",ram:"DDR4",fans:2,rgb:1,argb:0,short:!0,tones:["black","grey"],about:"budget board"},slatepro:{type:"board",name:"Slate Pro E1",price:140,level:3,socket:"E1",ram:"DDR4",fans:3,rgb:1,argb:1,tones:["grey","brown","black"],about:"tough board"},flint:{type:"board",name:"Flint V2",price:125,level:3,socket:"V2",ram:"DDR5",fans:1,rgb:1,argb:1,tones:["black","grey","cyan"],about:"everyday board"},basalt:{type:"board",name:"Basalt V2",price:160,level:3,socket:"V2",ram:"DDR5",fans:2,rgb:0,argb:2,leds:12,tones:["white","silver","wood"],about:"studio board"},basaltpro:{type:"board",name:"Basalt Pro V2",price:245,level:6,socket:"V2",ram:"DDR5",fans:3,rgb:0,argb:3,leds:20,tones:["black","silver"],about:"flagship board"},veil:{type:"board",name:"Veil V2",price:220,level:7,socket:"V2",ram:"DDR5",fans:3,rgb:0,argb:2,tones:["white","silver"],about:"clean-front board"},anvil:{type:"board",name:"Anvil V2",price:330,level:9,socket:"V2",ram:"DDR5",fans:3,rgb:0,argb:2,leds:8,tones:["black","brass"],about:"overclocking board"},swift8:{type:"ram",name:"Swift 8 GB",price:30,level:1,ram:"DDR4",gb:8,tall:31,bare:!0,color:2779973,tones:["green"]},swift16:{type:"ram",name:"Swift 16 GB",price:55,level:1,ram:"DDR4",gb:16,tall:35,color:2303787,tones:["black"]},swift16w:{type:"ram",name:"Swift Glow 16 GB",price:72,level:3,ram:"DDR4",gb:16,tall:44,leds:10,color:15659248,tones:["white"]},swift32:{type:"ram",name:"Swift 32 GB",price:105,level:3,ram:"DDR4",gb:32,tall:35,color:11740702,tones:["red","black"]},flux16:{type:"ram",name:"Flux 16 GB",price:85,level:3,ram:"DDR5",gb:16,tall:35,color:2303787,tones:["black"]},flux32:{type:"ram",name:"Flux 32 GB",price:150,level:5,ram:"DDR5",gb:32,tall:44,leds:12,color:2896182,tones:["black","grey"]},flux32w:{type:"ram",name:"Flux Glow 32 GB",price:168,level:5,ram:"DDR5",gb:32,tall:44,leds:12,color:15922420,tones:["white"]},flux64:{type:"ram",name:"Flux 64 GB",price:290,level:8,ram:"DDR5",gb:64,tall:56,leds:12,color:10134699,tones:["silver","black"]},pika40:{type:"gpu",name:"Pika 40",price:110,level:1,speed:45,watts:60,length:168,high:115,thick:40,noise:27,shape:"single",color:10135472,tones:["black","silver"]},pika50:{type:"gpu",name:"Pika 50",price:160,level:1,speed:60,watts:75,length:200,high:115,thick:40,noise:29,shape:"single",color:15328472,tones:["black"]},pika60:{type:"gpu",name:"Pika 60",price:250,level:1,speed:90,watts:150,length:230,high:123,thick:50,noise:31,shape:"dual",color:15774761,tones:["black","yellow"]},lynx65:{type:"gpu",name:"Lynx 65",price:340,level:2,speed:115,watts:180,length:260,high:111,thick:40,noise:33,shape:"blower",color:7323616,tones:["black","blue"]},lynx70:{type:"gpu",name:"Lynx 70",price:450,level:3,speed:140,watts:220,length:290,high:134,thick:51,noise:33,shape:"dual",color:4168664,tones:["black","blue"]},lynx70q:{type:"gpu",name:"Lynx 70 Quiet",price:510,level:4,speed:140,watts:200,length:305,high:138,thick:65,noise:25,shape:"triple",shell:15264746,color:9413526,tones:["white","silver"]},lynx80:{type:"gpu",name:"Lynx 80",price:620,level:4,speed:170,watts:270,length:315,high:138,thick:65,noise:34,shape:"triple",leds:14,color:3108784,tones:["black","grey"]},lynx80w:{type:"gpu",name:"Lynx 80 Hydro",price:780,level:8,speed:178,watts:270,length:260,high:153,thick:29,noise:0,shape:"water",water:!0,color:14015970,tones:["silver","black"]},tiger85:{type:"gpu",name:"Tiger 85",price:750,level:5,speed:190,watts:300,length:304,high:137,thick:40,noise:35,shape:"slim",leds:10,color:15764043,tones:["black","silver"]},tiger90:{type:"gpu",name:"Tiger 90",price:900,level:6,speed:215,watts:340,length:340,high:142,thick:68,noise:36,shape:"flagship",leds:20,color:14837820,tones:["black","red"]},tiger95:{type:"gpu",name:"Tiger 95",price:1400,level:9,speed:260,watts:420,length:355,high:149,thick:75,noise:37,shape:"flagship",leds:24,color:12724269,tones:["black","red"]},brick450:{type:"psu",name:"Brick 450",price:45,level:1,watts:450,noise:28,grade:"bare"},brick550:{type:"psu",name:"Brick 550",price:60,level:1,watts:550,noise:28,grade:"bare"},brick650:{type:"psu",name:"Brick 650",price:80,level:2,watts:650,noise:27,grade:"black"},hush650:{type:"psu",name:"Hush 650",price:125,level:3,watts:650,noise:15,grade:"white"},brick750:{type:"psu",name:"Brick 750",price:100,level:3,watts:750,noise:27,grade:"black"},hush850:{type:"psu",name:"Hush 850",price:175,level:5,watts:850,noise:15,grade:"white"},brick1000:{type:"psu",name:"Brick 1000",price:170,level:5,watts:1e3,noise:28,grade:"best"},brick1200:{type:"psu",name:"Brick 1200",price:240,level:8,watts:1200,noise:29,grade:"best"},puck:{type:"cooler",name:"Puck",price:20,level:1,resist:.42,height:47,noise:38,shape:"round",tones:["silver","black"]},disc:{type:"cooler",name:"Saucer",price:35,level:1,resist:.36,height:75,noise:35,shape:"flat",tones:["silver","black"]},petal:{type:"cooler",name:"Petal",price:45,level:2,resist:.34,height:62,noise:33,shape:"flower",tones:["pink","silver"]},tower:{type:"cooler",name:"Tower",price:60,level:2,resist:.28,height:150,noise:28,shape:"tower",tones:["silver","black"]},arch:{type:"cooler",name:"Archway",price:75,level:3,resist:.29,height:134,noise:26,shape:"arch",tones:["black","silver"]},whisper:{type:"cooler",name:"Whisper Tower",price:95,level:4,resist:.3,height:152,noise:20,shape:"tower",pair:!0,tones:["white","silver"]},twin:{type:"cooler",name:"Twin Peak",price:85,level:4,resist:.25,height:155,noise:30,shape:"dual",tones:["black","silver"]},drift240:{type:"cooler",name:"Drift 240",price:110,level:4,resist:.2,height:55,noise:27,shape:"aio",rad:240,leds:12,tones:["black"]},glacier:{type:"cooler",name:"Glacier",price:110,level:5,resist:.22,height:165,noise:27,shape:"dual",tones:["silver","blue"]},monolith:{type:"cooler",name:"Monolith",price:110,level:5,resist:.44,height:158,noise:0,shape:"fanless",tones:["black"]},drift280:{type:"cooler",name:"Drift 280",price:130,level:5,resist:.19,height:55,noise:26,shape:"aio",rad:280,leds:12,white:!0,tones:["white"]},drift360:{type:"cooler",name:"Drift 360",price:160,level:6,resist:.18,height:55,noise:25,shape:"aio",rad:360,leds:16,tones:["black"]},frost:{type:"cooler",name:"Frostbite",price:135,level:8,resist:.21,height:168,noise:25,shape:"dual",leds:10,tones:["black","grey"]},tidepool:{type:"cooler",name:"Tidepool loop kit",price:750,level:8,resist:.18,height:40,noise:22,shape:"loop",rad:360,loop:!0,leds:14,tones:["silver","black"]},dash250:{type:"ssd",name:"Dash 250 GB",price:30,level:1,gb:250},dash500:{type:"ssd",name:"Dash 500 GB",price:45,level:1,gb:500},dash1000:{type:"ssd",name:"Dash 1 TB",price:75,level:1,gb:1e3},dash2000:{type:"ssd",name:"Dash 2 TB",price:130,level:2,gb:2e3,sink:!0},dash4000:{type:"ssd",name:"Dash 4 TB",price:280,level:5,gb:4e3,sink:!0},dash8000:{type:"ssd",name:"Dash 8 TB",price:620,level:8,gb:8e3,sink:!0},crate:{type:"case",name:"Crate",price:65,level:1,maxGpu:300,maxCooler:160,maxRad:0,look:1,air:.06,hush:0,front:"office",color:14274746,tones:["beige"]},harbor:{type:"case",name:"Harbor",price:95,level:2,maxGpu:360,maxCooler:170,maxRad:280,look:2,air:.055,hush:0,front:"panel",color:3498106,tones:["blue"]},ember:{type:"case",name:"Coral",price:95,level:3,maxGpu:360,maxCooler:170,maxRad:280,look:2,air:.055,hush:0,front:"mesh",color:12731706,tones:["red"]},gust:{type:"case",name:"Gust",price:120,level:3,maxGpu:365,maxCooler:170,maxRad:360,look:2,air:.04,hush:0,front:"mesh",color:2303787,tones:["black"]},cocoon:{type:"case",name:"Cocoon",price:145,level:4,maxGpu:350,maxCooler:168,maxRad:280,look:2,air:.07,hush:5,front:"padded",color:4541520,tones:["grey","black"]},walnut:{type:"case",name:"Walnut",price:190,level:5,maxGpu:355,maxCooler:168,maxRad:280,look:3,air:.055,hush:2,front:"wood",color:2367775,tones:["wood","black","brass"]},peony:{type:"case",name:"Peony",price:160,level:5,maxGpu:360,maxCooler:170,maxRad:360,look:3,air:.05,hush:0,front:"mesh",color:15770559,tones:["pink"]},arctic:{type:"case",name:"Arctic",price:175,level:5,maxGpu:365,maxCooler:170,maxRad:360,look:3,air:.045,hush:0,front:"smoked",color:15856886,tones:["white"]},whiff:{type:"fan",name:"Whiff fan",price:10,level:1,air:1,noise:27,blades:7,color:3818057,tones:["black"]},breeze:{type:"fan",name:"Breeze fan",price:18,level:2,air:1.2,noise:22,blades:9,color:14673126,frame:15659248,tones:["white"]},gale:{type:"fan",name:"Gale fan",price:26,level:3,air:1.9,noise:32,blades:9,color:11740702,tones:["red","black"]},moth:{type:"fan",name:"Moth fan",price:32,level:4,air:1.1,noise:14,blades:7,ring:!0,color:9413526,frame:5660506,tones:["grey","green"]},aurora:{type:"fan",name:"Halo fan",price:40,level:4,air:1.4,noise:20,blades:7,leds:16,plug:5,color:3818057,tones:["black"]},auroraw:{type:"fan",name:"Halo fan, white",price:42,level:5,air:1.4,noise:20,blades:7,leds:16,plug:5,color:15133420,frame:15922420,tones:["white"]},prism:{type:"fan",name:"Prism fan",price:58,level:7,air:1.5,noise:21,blades:9,ring:!0,leds:40,plug:5,color:3818057,tones:["black","silver"]},dots:{type:"strip",name:"Dot strip",price:8,level:2,leds:10,plug:12,length:300},glowline:{type:"strip",name:"Glowline strip",price:18,level:3,leds:28,plug:5,length:400},silk:{type:"strip",name:"Silk strip",price:30,level:5,leds:44,plug:5,length:430},hub:{type:"hub",name:"Light hub",price:28,level:3},sleeveb:{type:"sleeve",name:"Black cable set",price:25,level:2,color:1777443,tones:["black"]},sleevew:{type:"sleeve",name:"White cable set",price:28,level:3,color:15790574,tones:["white"]},sleever:{type:"sleeve",name:"Red cable set",price:28,level:3,color:11740702,tones:["red"]},sleevep:{type:"sleeve",name:"Pink cable set",price:30,level:4,color:15765428,tones:["pink"]},sleevec:{type:"sleeve",name:"Copper cable set",price:32,level:4,color:11038780,tones:["brown","brass"]},sleeveg:{type:"sleeve",name:"Lit cable set",price:65,level:6,leds:108,lit:!0,color:15133420,tones:["white"]}},dd={case:"Cases",psu:"Power supplies",board:"Motherboards",cpu:"Processors",cooler:"Coolers",fan:"Case fans",ram:"Memory",ssd:"Storage",gpu:"Graphics cards",strip:"Light strips",hub:"Light hubs",sleeve:"Cable sets"},n0=n=>n>=1e3?`${n/1e3} TB`:`${n} GB`,Fs=n=>n.tones?`, ${n.tones.join(" and ")}`:"",_o=n=>n.leds?", lit":"";function yo(n){switch(n.type){case"cpu":return`Socket ${n.socket}, speed ${n.speed}, ${n.watts} W`;case"board":return`Socket ${n.socket}, ${n.ram}, ${n.fans} fan plug${n.fans>1?"s":""}, light plugs: ${[n.rgb&&`${n.rgb} \xD7 12 V`,n.argb&&`${n.argb} \xD7 5 V`].filter(Boolean).join(", ")||"none"}. ${n.about[0].toUpperCase()}${n.about.slice(1)}${Fs(n)}${_o(n)}`;case"ram":return`${n.ram}, one stick, ${n.tall} mm tall${Fs(n)}${_o(n)}`;case"gpu":return`Speed ${n.speed}, ${n.watts} W, ${n.length} mm, ${n.noise} dB${Fs(n)}${_o(n)}${n.water?". Needs a water loop":""}`;case"psu":return`${n.watts} W, ${n.noise} dB, ${{bare:"loose coloured wires",black:"black cables",white:"white",best:"socket panel"}[n.grade]}`;case"cooler":return`${n.rad?`${n.rad} mm radiator`:`${n.height} mm tall`}, ${n.resist<.24?"best":n.resist<.32?"strong":"basic"} cooling, ${n.noise?`${n.noise} dB`:"silent"}${Fs(n)}${_o(n)}`;case"ssd":return`${n0(n.gb)}${n.sink?", with heatsink":""}`;case"case":return`Looks ${"\u2605".repeat(n.look)}, cards to ${n.maxGpu} mm, coolers to ${n.maxCooler} mm, ${n.maxRad?`radiators to ${n.maxRad} mm`:"no radiators"}${Fs(n)}${n.air<.05?", airy":""}${n.hush?", padded walls":""}`;case"fan":return`${n.air>=1.6?"Strong":n.air>=1.2?"Good":"Gentle"} airflow, ${n.noise} dB${Fs(n)}${n.leds?`, ${n.leds} lights (5 V)`:""}`;case"strip":return`${n.length} mm, ${n.leds} lights, ${n.plug} V plug${n.plug===12?". One colour at a time, dots show":n.leds>40?". Perfectly smooth":". Smooth"}`;case"hub":return"Runs 200 lights from the power supply, 5 V plugs";case"sleeve":return`Dresses the power cables${Fs(n)}${_o(n)}`}}var xr={quick:{name:"Power screwdriver",price:200,level:2,text:"Screws turn three times faster."},tester:{name:"Part tester",price:300,level:3,text:"Shows which parts are faulty when you point at them, and in your stock."},cables:{name:"Cable kit",price:350,level:3,text:"One click plugs in every cable."},shelf:{name:"Bigger shelf",price:400,level:4,text:"Take five jobs at once instead of three."},blower:{name:"Air blower",price:250,level:4,text:"One click clears all the dust."},auto:{name:"Auto screwdriver",price:700,level:5,text:"One click does every screw on a part."}};var ph=`Aisha Abel Adaeze Agnes Ahmad Aiko Alejandro Amara Amir Ana Anders Anika Arjun Astrid Ayo Beatriz Ben Bilal Bjorn Bronwyn
Carlos Chidi Chloe Ciara Dalia Daniel Dewi Diego Dmitri Ebele Elif Emeka Enzo Esi Eun-ji Farah Fatima Felix Freya Gabriela
Goran Greta Hana Haruto Hassan Helga Hugo Ibrahim Ines Ingrid Isabel Ivan Jamal Jasper Javier Jia Jin Joao Kai Kamala
Kateryna Keira Khadija Kofi Lars Layla Leila Lena Liam Linh Lucia Maja Malik Marek Mateo Mei Mila Minh Mohini Nadia
Naveen Ngozi Nikolai Noor Nora Obinna Olga Omar Oscar Paolo Pedro Petra Pia Priya Quinn Rafael Rania Ravi Rosa Ruth
Sam Sanjay Sanna Selam Siti Sofia Stefan Tala Tara Tariq Tomas Tuan Uma Valentina Victor Wei Yara Yusuf Zanele Zoe`.split(/\s+/),_r={"Mrs Okafor":{likes:["virus","dust","tuneup"],hello:"Dear young person,",warm:"You did such a lovely job last time. I have told my whole choir.",cold:"I am giving you one more chance. My nephew says I should not.",bye:"Kind regards, Mrs Okafor"},"Big Dave":{likes:["score","loud","hot"],hello:"ALRIGHT MATE",warm:"LAST ONE WAS SPOT ON. TOP WORK",cold:"NOT BEING FUNNY BUT LAST TIME WAS ROUGH",bye:"CHEERS, DAVE"},"Professor Lindqvist":{likes:["cpu","ram","storage"],hello:"To the technician.",warm:"Your previous work was, statistically, excellent.",cold:"I have documented the shortcomings of your previous work. Please improve upon them.",bye:"Prof. E. Lindqvist"},Pixelpanda:{likes:["score","case","style","lights"],hello:"hiii",warm:"chat still talks about how good my pc runs now",cold:"so last time was kind of not it?",bye:"ok thx, pixelpanda"},"Mr Tan":{likes:["replace","diagnose","storage"],hello:"Hello.",warm:"Last time was good. No complaints.",cold:"Last time was not good.",bye:"Tan."},"Aunt Marisol":{likes:["dust","case","virus"],hello:"Hola, my dear!",warm:"Everyone at dinner asked who fixed it. I said, a genius.",cold:"I am not angry. I am only disappointed.",bye:"Kisses, Marisol"},Vesper:{likes:["double","diagnose","hot"],hello:"It is happening again.",warm:"You silenced it last time. I was grateful.",cold:"Last time, you did not listen to it.",bye:"V."},"Coach Bruno":{likes:["ram","cpu","build"],hello:"Let's go, champ!",warm:"You brought the A game last time!",cold:"We lost that last one. Shake it off. Do better.",bye:"Hustle, Coach Bruno"}},fd={virus:[["Pop-ups everywhere","Every time I open anything, I win another free cruise. Please get rid of whatever this is."],["My mouse has opinions","The pointer moves by itself and opens adverts for hats. I do not even like hats."],["I clicked the thing","It said my PC was slow and offered to fix it for free. It is much slower now."],["Homepage changed itself","My browser speaks a language I do not, and it wants my card number."]],dust:[["Sounds like a hairdryer","It has lived under my bed for three years. Could you give the inside a proper clean?"],["Three cats, one PC","I looked through the vent and something looked back. Please clean it out."],["Workshop PC","It sits next to my table saw. I think it is mostly sawdust by now."]],tuneup:[["Make it like new","It is slow, filthy and full of things I never installed. Give it the full treatment, please."],["Selling it to my brother","He will complain about everything, so I want it clean inside and out. Software too."]],ram:[["Too many tabs","It crawls with a few programs open. I have {now} GB of memory. Please take it to at least {goal} GB."],["Photo editor keeps freezing","The help page says I need {goal} GB of memory. I have {now}. Can you sort it out?"],["Slideshow mode","Switching windows takes so long I make tea. I was told {goal} GB of memory would cure it."]],storage:[["Out of space again","I deleted every photo I could live without. Please fit at least {goal} of storage. I have a backup, so nothing needs copying."],["One game ate my drive","It wants another update and there is nothing left to delete. I would like {goal} or more."],["Wedding videos","I film weddings and I have run out of room for the crying. At least {goal}, please. Everything is backed up."]],replace:[["Dead {part}","A friend tested it and says the {part} has died. It was a {name}. The same or something better, please."],["There was a smell","It was the {part}, a {name}. It is not coming back. Please fit another, no weaker than the old one."]],hot:[["I can fry an egg on it","My legs are sweating from the thing under my desk. Can you get the processor to {goal} \xB0C or lower when it is working hard?"],["Slows down after ten minutes","It starts fast and then wades through glue. A forum told me to ask for {goal} \xB0C or less."],["Attic office","It is warm up here before I even switch it on. I need the processor at {goal} \xB0C or below."]],loud:[["Neighbours have noticed","It sounds like a drone landing. I would like it at {goal} dB or quieter."],["Recording a podcast","Listeners asked who is vacuuming. It must be {goal} dB or less."],["Sleeping baby","The baby sleeps in the same room as my PC. For now. {goal} dB at most, please."]],cpu:[["The program says no","My work software wants a processor with a speed of {goal} or more. Mine is a {name}. Do whatever you have to do."],["Spreadsheet of doom","It has forty thousand rows and it takes an hour. I need a processor rated {goal} or better."]],case:[["It is ugly","The insides are fine. The outside looks like a filing cabinet. Please move everything into a case with at least {goal} for looks."],["It is on camera now","People can see my PC behind me in calls. It needs a new home. {goal} for looks or better, same insides."]],score:[["I need more frames","It scores about {now} in FrameMark. My rival has {goal}. Get me there and I will never mention it again. (I will.)"],["Tournament next week","The organisers want {goal} in FrameMark. I get {now} on a good day."]],build:[["Build me a PC","I want a brand new PC, built by you. Pick whatever you like, as long as it does what I need."],["First ever PC","I have saved since spring. I do not know what any of the parts are called. I trust you."],["Starting a studio","I need a machine that will not embarrass me in front of clients."]],double:[["It got worse","I tried to fix it myself with a video. Now it is broken in a new way as well. Please do not laugh."],["Fell down the stairs","Only the last few steps. It has not been right since."],["Lightning","There was a storm. There was a bang. I would like my PC back."]],style:[["Make it {theme}","The PC is fine. It is just so ugly. I want {words}. And {wish}, please. Change what you need to, but keep it as fast as it is."],["It is for my new room","I painted the whole room to match. The PC has to be {words}. I would love {wish} too."],["My stream needs a backdrop","Picture {words}. That is what I want behind me. Oh, and {wish}."]],showpiece:[["A PC that stops people talking","Build me something from nothing: {words}. With {wish}. I want visitors to walk past the television to look at it."],["The {theme} build","I drew it on a napkin and lost the napkin. It was {words}. It had {wish}. It also needs to be a good PC."]],"lights-odd":[["One of them will not listen","All my lights do one thing and one strip does another. It is like a choir with one drunk."]],"lights-half":[["Half a rainbow","The rainbow runs along and stops in the middle, as if it hit a wall."]],"lights-plug":[["A strip went dark","I moved my desk, and one light strip has not come back on."]],liquid:[["No more fans on fans","I want one of those coolers with the tubes. My {name} looks like a filing cabinet."],["Water. In a computer. On purpose.","My flatmate has liquid cooling and will not shut up about it. Give me the same, but better."]],loop:[["The real thing","Not a box with two hoses. A proper water loop, with a tank, and tubes, and coolant I can see. I know what it costs."],["An aquarium without fish","I want to watch it move. Build me a water loop, and please make sure it does not leak on my carpet."]],"loop-murky":[["Pond water","My loop used to be clear pink. Now something is living in it, and the PC runs hot."]],"loop-leak":[["There is a stain on my desk","It is pink and it was not there on Monday. The PC keeps switching itself off."]],none:[["Completely dead","I press the button and nothing happens at all."],["It has gone quiet","Yesterday it worked. Today it is furniture."]],all:[["Blinks and dies","The lights blink once and then it gives up. My cousin says it is haunted."]],cpuLight:[["Fans but no picture","The fans spin and nothing else happens. I need it for work."],["Pretending to work","It makes all the right noises. The screen disagrees."]],dram:[["Black screen","The fans spin but the screen stays black. It was fine yesterday."],["Moved house","It survived the van. It has not shown a picture since."]],vga:[["No signal","I can hear it start up, but the screen says no signal."],["Monitor is asleep","The PC hums away and the monitor floats a little box around."]],boot:[["White text","It turns on, then shows white text about a missing device."],["It forgot everything","It starts and then asks me where its brain went."]],heat:[["Switches itself off","It runs for a minute and then stops. The side is too hot to touch."],["One minute wonder","I get exactly long enough to type my password."]]},pd=["Worked last time I tried it. That was a while ago.","My ex left it. Take it away.","House clearance. No idea.","Probably just needs a clean.","Selling because I bought a console.","Bit temperamental. Lovely when it feels like it.","Sold as seen. Please do not call me.","It only did the smoke thing once.","Son says it is broken. Son says a lot of things.","Found in the office when we moved in."],ks={monitor:{title:"On the monitor",text:"They'll tell you what it does. They'll never tell you what's wrong. That's the job."},toolwall:{title:"By the tools",text:"Everything in there is held by something. Nothing worth taking comes out in one go."},bench:{title:"Under the lamp",text:"If it won't come out, something is sitting on it. If it won't go in, read the label again."},shelf:{title:"On the shelf",text:"Dust is a blanket. Computers do not want a blanket."},door:{title:"By the door",text:"Parts come in the night. Patience is cheaper than a courier."},window:{title:"On the window frame",text:"Metal on metal never quite touches. There is a grey paste for that. I once forgot it. Once."},poster:{title:"Behind the poster",text:"Two sticks beat one. But when one goes bad, they look like twins. Send them in alone and see who lies."},desk:{title:"Under the desk",text:"Quiet, cool, cheap. I could always find them two of the three."}},mh={none:{title:"No life at all",text:"Power is a river. Follow it from the wall. It has to arrive somewhere before anything wakes."},all:{title:"One flash, then nothing",text:"The river ran and the town did not wake. Do not blame the river."},cpu:{title:"First light stays on",text:"The thinker is silent. Perhaps it is dead. Perhaps nobody fed it: it has a cable of its own, up in the corner."},dram:{title:"Second light stays on",text:"It woke up and could not remember. There may be two of them. Only one may be guilty."},vga:{title:"Third light stays on",text:"It thinks, it remembers, it cannot draw. Big artists need their own supply."},boot:{title:"Fourth light stays on",text:"All of it works, and it has nowhere to go. Look for the smallest thing on the board."},heat:{title:"Runs, then stops",text:"It is protecting itself. Heat has to climb: chip, paste, metal, fan, out. Find the missing rung."},leak:{title:"Drops where there should be none",text:"Water always tells you where it has been. It never tells you before. Look for the ring that turns under your finger."},trip:{title:"Dies when it works hard",text:"It idles happily and faints when asked to run. Add up what it eats. Then look at who is cooking."}};var hs={"Ice white":"#eaf4ff","Warm white":"#ffb46b",Red:"#ff1a1a",Orange:"#ff6a00",Green:"#19ff5a",Cyan:"#00e5ff",Blue:"#1f55ff",Violet:"#6a2bff",Magenta:"#ff2bd6",Pink:"#ff6fb5",Off:"#000000"},xd={static:"Steady",breathing:"Breathing",cycle:"Colour cycle",rainbow:"Rainbow wave",comet:"Comet",starry:"Starry",heat:"Temperature"},i0=["static","breathing","comet","starry"],gi={snow:{name:"Snow",words:"all white, like the first morning of the holidays",body:["white","silver"],accent:[],light:["Ice white"],effects:["static"]},coalfire:{name:"Coalfire",words:"black and red, like something is burning inside",body:["black","grey"],accent:["red"],light:["Red"],effects:["static","breathing"]},blossom:{name:"Blossom",words:"white and pink, soft as a spring tree",body:["white","silver"],accent:["pink"],light:["Pink"],effects:["static","breathing"]},neon:{name:"Neon night",words:"dark, with pink or cyan light, like a city in the rain",body:["black","grey"],accent:[],light:["Magenta","Cyan"],effects:i0},midnight:{name:"Midnight",words:"black, with just a low violet glow",body:["black","grey"],accent:[],light:["Violet"],effects:["static"]},cabin:{name:"Cabin",words:"wood and warm light, like a cabin with the fire lit",body:["wood","brown","black"],accent:["wood","brass"],light:["Warm white","Off"],effects:["static"]},ghost:{name:"Ghost",words:"black, and not one single light",body:["black"],accent:[],light:["Off"],effects:["static"]},carnival:{name:"Carnival",words:"every colour there is, all moving together",body:null,accent:[],light:null,effects:["rainbow"]}},vo={strips:{text:"two light strips",ok:n=>["strip1","strip2","strip3"].filter(e=>n.parts[e]).length>=2},memory:{text:"memory that lights up",ok:n=>!!le[n.parts.ram1?.id]?.leds},sleeves:{text:"a cable set",ok:n=>!!n.parts.sleeves},liquid:{text:"liquid cooling",ok:n=>!!le[n.parts.cooler?.id]?.rad}},_d=["fan1","fan2","fan3"],zs=["strip1","strip2","strip3"],s0=100,r0=200,ai=n=>`led-${n}`,on=(n,e)=>le[n.parts[e]?.id],Bs=n=>[...zs,..._d].filter(e=>on(n,e)?.plug);function md(n){return n.parts.hub?r0:(on(n,"board")?.argb||0)*s0}function bo(n,e){let t=on(n,e),i=on(n,"board");return i?t.plug===12?zs.filter(r=>r!==e&&on(n,r)?.plug===12&&n.cables[ai(r)]).length<i.rgb?"":`${i.name} has no free 12 V light plug.`:n.parts.hub||i.argb?"":`${i.name} has no 5 V light plug. The pins do not match.`:"There is no motherboard to plug it into."}function Ai(n){let e=Bs(n).filter(s=>n.cables[ai(s)]),t=["board","gpu","cooler","ram1","ram2","sleeves"].filter(s=>on(n,s)?.leds),i=e.filter(s=>on(n,s).plug===5).reduce((s,r)=>s+on(n,r).leds,0);return{lit:[...e,...t],leds:i,budget:md(n),over:i>md(n),dark:Bs(n).length-e.length}}function gd(n){let[e,t,i]=[1,3,5].map(a=>parseInt(n.slice(a,a+2),16)/255),s=Math.max(e,t,i),r=s-Math.min(e,t,i);return{h:((r?s===e?(t-i)/r%6:s===t?(i-e)/r+2:(e-t)/r+4:0)*60+360)%360,s:s?r/s:0,v:s}}function o0(n,e){let t=gd(hs[n]);return Math.max(...e.map(i=>{if(i==="Off"||n==="Off")return i===n?1:0;let s=gd(hs[i]);if(s.s<.2||t.s<.2)return t.s<.2&&s.s<.2?1:0;let r=Math.abs((t.h-s.h+540)%360-180);return Math.max(0,Math.min(1,(60-r)/40))}))}var a0={case:5,gpu:4,board:3,cooler:3,fans:3,ram:2,sleeves:2};function yd(n,{theme:e,wish:t},i){let s=gi[e],r=_d.filter(M=>n.parts[M]),o=["ram1","ram2"].filter(M=>n.parts[M]),a={tones:on(n,"psu")?.grade==="bare"?["yellow","red","black"]:["black"]},l={case:[on(n,"case")],gpu:[on(n,"gpu")],board:[on(n,"board")],cooler:[on(n,"cooler")],fans:r.map(M=>on(n,M)),ram:o.map(M=>on(n,M)),sleeves:[on(n,"sleeves")||a]};!r.length&&on(n,"cooler")?.rad&&(l.fans=l.cooler);let c=[...s.body||[],...s.accent],h=0;for(let[M,g]of Object.entries(a0)){let S=l[M].filter(Boolean);S.length&&(h+=g*S.filter(L=>!s.body||c.includes(L.tones[0])).length/S.length)}let u=Object.values(l).flat().filter(Boolean).flatMap(M=>M.tones),d=s.body?Math.max(0,40*h/22-(s.accent.length&&!s.accent.some(M=>u.includes(M))?10:0)):40*Math.min(1,new Set(u).size/9),p=Ai(n),{color:f,effect:_,fault:x}=n.glow,m=p.lit.length>0&&f!=="Off",y;s.light?m?["cycle","rainbow","heat"].includes(_)?y=6:y=25*o0(f,s.light)*(s.effects.includes(_)?1:.6):y=s.light.includes("Off")?25:0:y=m?(_==="rainbow"?25:10)*Math.min(1,p.lit.length/6):0;let E=(n.tidy?5:0)+(i?5:0)+(zs.some(M=>on(n,M)?.id==="dots"||on(n,M)?.plug===12)?0:5)+(p.dark||p.over||x?0:5),w=(new Set(r.map(M=>n.parts[M].id)).size<=1?5:0)+(new Set(o.map(M=>n.parts[M].id)).size===1?5:0)+(!t||vo[t].ok(n)?5:0),T=Math.round;return{colours:T(d),lights:T(y),tidy:E,finish:w,total:T(d)+T(y)+E+w}}var Jt={case:{type:"case",screws:0,needs:null,name:"case"},psu:{type:"psu",screws:2,needs:"case",name:"power supply"},board:{type:"board",screws:4,needs:"case",name:"motherboard"},cpu:{type:"cpu",screws:0,needs:"board",name:"processor"},cooler:{type:"cooler",screws:2,needs:"cpu",name:"cooler"},ram1:{type:"ram",screws:0,needs:"board",name:"memory, left slot"},ram2:{type:"ram",screws:0,needs:"board",name:"memory, right slot"},ssd:{type:"ssd",screws:1,needs:"board",name:"storage"},gpu:{type:"gpu",screws:1,needs:"board",name:"graphics card"},fan1:{type:"fan",screws:1,needs:"case",name:"upper front fan"},fan2:{type:"fan",screws:1,needs:"case",name:"lower front fan"},fan3:{type:"fan",screws:1,needs:"case",name:"top fan"},sleeves:{type:"sleeve",screws:0,needs:"psu",name:"cable set"},hub:{type:"hub",screws:0,needs:"case",name:"light hub"},strip1:{type:"strip",screws:0,needs:"case",name:"top light strip"},strip2:{type:"strip",screws:0,needs:"case",name:"front light strip"},strip3:{type:"strip",screws:0,needs:"case",name:"floor light strip"}},Tn=Object.keys(Jt),Hs=["fan1","fan2","fan3"],Zn={main:{from:"psu",to:"board",name:"main power cable"},cpu:{from:"psu",to:"board",name:"processor power cable"},gpu:{from:"psu",to:"gpu",name:"graphics power cable"},fan:{from:"cooler",to:"board",name:"cooler cable"},tube1:{from:"cooler",to:"cooler",name:"tube from the pump to the processor",tube:!0},tube2:{from:"cooler",to:"cooler",name:"tube to the radiator",tube:!0},tube3:{from:"cooler",to:"cooler",name:"tube back to the tank",tube:!0},tube4:{from:"gpu",to:"cooler",name:"tube from the graphics card",tube:!0}},Ed={clear:"Clear",cyan:"Cyan",red:"Red",violet:"Violet",white:"Pastel white",pink:"Pastel pink"},ps=3,Ad=6,Rd=[0,80,220,420,700,1050,1500,2100,2900,3900],vd=100,l0=7,bd=-500,xh=540,Xs=1080,Cd=(Xs-xh)/480,_h={slow:{name:"Next day",price:10},fast:{name:"Right now",price:40}},Ht=(n,e)=>n[Math.floor(e()*n.length)],Ve=(n,e)=>n.parts[e]?le[n.parts[e].id]:null,c0=n=>Tn.filter(e=>Jt[e].needs===n);function yh(){return{parts:{},panel:{on:!1,screws:[!1,!1]},cables:{},paste:!1,dust:Array(Ad).fill(!1),virus:!1,on:!1,verified:!1,score:0,tidy:!1,glow:{color:"Ice white",effect:"rainbow",fault:""},coolant:{color:"clear",level:0,murky:!1,tested:!1}}}function $i(n){let e=Ve(n,"cooler")?.loop,t=Ve(n,"gpu")?.water;return Object.keys(Zn).filter(i=>n.parts[Zn[i].from]&&n.parts[Zn[i].to]&&(i!=="gpu"||Ve(n,"gpu").watts>75)&&(!Zn[i].tube||e&&(i!=="tube4"||t)))}var Ba=n=>Bs(n).filter(e=>!n.cables[ai(e)]&&!bo(n,e)),h0=n=>$i(n).every(e=>n.cables[e])&&!Ba(n).length,u0=["tower","dual","arch"],Md=(n,e)=>n.height+(u0.includes(n.shape)?Math.max(0,e-45):0),Pd=n=>Math.max(0,...["ram1","ram2"].map(e=>Ve(n,e)?.tall||0)),d0={top:"at the top",front:"at the front",low:"down low"},vh=55;function za(n,e){let t=Ve(n,"case"),i=t.maxRad?e.rad>t.maxRad?`${t.name} only holds radiators to ${t.maxRad} mm.`:"":`${t.name} has no room for a radiator.`;return{top:i||(n.parts.fan3?"A fan is in the way at the top.":Pd(n)>50?"The memory is too tall for a radiator above it.":""),front:i||(n.parts.fan1||n.parts.fan2?"Fans are in the way at the front.":Ve(n,"gpu")?.length>t.maxGpu-vh?"The graphics card leaves no room at the front.":"")}}function ms(n,e,t){let i=le[e];if(i.type!==Jt[t].type)return`That is not a ${Jt[t].name}.`;if(n.parts[t])return`There is already a ${Jt[t].name} fitted.`;if(Jt[t].needs&&!n.parts[Jt[t].needs])return`There is no ${Jt[Jt[t].needs].name} to hold it.`;let s=Ve(n,"board"),r=Ve(n,"case");if(t==="cpu"&&i.socket!==s.socket)return`${i.name} needs socket ${i.socket}. ${s.name} has ${s.socket}.`;if(i.type==="ram"&&i.ram!==s.ram)return`${s.name} takes ${s.ram}, not ${i.ram}.`;let o=n.parts.cooler?.at,a=r?.maxGpu-(o==="front"||o==="low"?vh:0);if(t==="gpu"&&i.length>a)return`${i.name} is ${i.length-a} mm too long for ${r.name}${a<r.maxGpu?" with that radiator":""}.`;if(t==="gpu"&&i.water&&!Ve(n,"cooler")?.loop)return`${i.name} has no fans. It needs a water loop.`;if(t==="cooler"&&i.rad){let h=za(n,i);if(h.top&&h.front)return h.top}let l=t==="cooler"?i:Ve(n,"cooler"),c=Math.max(Pd(n),i.tall||0);if((t==="cooler"||i.type==="ram")&&l&&!l.rad){let h=Md(l,c)-r.maxCooler;if(h>0)return`${l.name} would be ${h} mm too tall for ${r.name}${Md(l,c)>l.height?" over that memory":""}.`}return i.type==="ram"&&o==="top"&&i.tall>50?`${i.name} would hit the radiator.`:t==="fan3"&&o==="top"||(t==="fan1"||t==="fan2")&&(o==="front"||o==="low")?"The radiator is in the way.":i.type==="fan"&&s&&Hs.filter(h=>n.parts[h]).length>=s.fans?`${s.name} can only run ${s.fans} case fan${s.fans>1?"s":""}.`:""}function Id(n,e){let t={ram:"ram1",fan:"fan1",strip:"strip1",sleeve:"sleeves"}[le[e].type]||le[e].type;if(t==="strip1")return!n.parts.board||!bo({...n,parts:{...n.parts,strip1:{id:e}}},"strip1");if(t==="fan1"||Jt[t].needs&&!n.parts[Jt[t].needs])return!0;let{[t]:i,...s}=n.parts;return!ms({...n,parts:s},e,t)}var Vs=n=>["ram1","ram2"].reduce((e,t)=>e+(Ve(n,t)?.gb||0),0),f0=n=>(Ve(n,"cpu")?.watts||0)+(Ve(n,"gpu")?.watts||0)+100,Ld=n=>Hs.filter(e=>n.parts[e]&&!n.parts[e].broken).slice(0,Ve(n,"board").fans).map(e=>Ve(n,e)),Dd=n=>n.dust.filter(Boolean).length;function ds(n){let e=Ve(n,"cpu").watts,t=Ld(n).reduce((s,r)=>s+r.air,0)+(Ve(n,"cooler").rad||0)/200,i=(e+Ve(n,"gpu").watts)*(Ve(n,"case").air/(1+.7*t));return Math.round(24+i+e*Ve(n,"cooler").resist+Dd(n)*2)}function yr(n){let e=[Ve(n,"gpu"),Ve(n,"cooler"),Ve(n,"psu"),...Ld(n)];return Math.round(10*Math.log10(e.reduce((t,i)=>t+10**(i.noise/10),0))-Ve(n,"case").hush+Dd(n)*.4)}function us(n){let e=(Ve(n,"cpu").speed**-4+Ve(n,"gpu").speed**-4)**-.25,t=(n.parts.ram1&&n.parts.ram2?1:.92)*(Vs(n)<16?.9:1);return Math.round(e*t*40)}function Ws(n){let e=r=>!n.parts[r]||n.parts[r].broken,t=(r,o)=>({ok:!1,light:r,text:o});if(e("psu")||!n.parts.board||!n.cables.main)return t("none","Nothing. No fans, no lights.");if(n.parts.board.broken)return t("all","Every light flashes once. Then silence.");if(e("cpu")||!n.cables.cpu)return t("cpu","The fans spin. The CPU light stays on.");let i=["ram1","ram2"].filter(r=>n.parts[r]);if(!i.length||i.some(r=>n.parts[r].broken))return t("dram","The fans spin. The CPU light goes out, and the DRAM light stays on.");if(e("gpu")||Ve(n,"gpu").watts>75&&!n.cables.gpu)return t("vga","It sounds alive, but the screen is black. The VGA light stays on.");if(e("ssd"))return t("boot","White text on a black screen: \u201CNo boot device found.\u201D The BOOT light stays on.");let s=Ve(n,"cooler");return s?.loop&&n.coolant.level&&n.parts.cooler.screws.includes(!1)?t("leak","A coloured drop falls on the graphics card. Everything switches off."):s?.rad&&!s.loop&&n.parts.cooler.broken?t("heat","The pump reads 0 RPM. Seconds later the processor passes 105 \xB0C and everything switches off."):s?.rad&&n.parts.cooler.at==="low"?t("heat","You hear gurgling, like a drain. The processor climbs past 105 \xB0C and everything switches off."):s?.loop&&n.coolant.murky?t("heat","It warms up slowly, minute by minute, until the processor passes 105 \xB0C. The coolant looks like pond water."):s?.loop&&(n.coolant.level<ps||$i(n).some(r=>Zn[r].tube&&!n.cables[r]))?t("heat","The pump whines, dry. The processor passes 105 \xB0C and everything switches off."):e("cooler")||!n.paste||!n.cables.fan||ds(n)>100?t("heat","A picture appears. A minute later the processor passes 105 \xB0C and everything switches off."):f0(n)>Ve(n,"psu").watts?t("trip","It starts, a game begins to load, and the whole PC cuts out."):{ok:!0,light:"ok",text:""}}var p0=n=>Tn.filter(e=>n.parts[e]?.screws.includes(!1)).length>0||n.panel.on&&n.panel.screws.includes(!1);function Nd(n,e){return c0(e).filter(i=>n.parts[i]).length?"Something is still attached to it.":""}function Ud(n,e,t){let i=[],s=(a,l,c,h)=>i.push({kind:a,slot:l,i:c,label:h}),r=Ve(n,"cooler"),o=(a,l,c)=>l.forEach((h,u)=>h!==c&&s("screw",a,u,`${c?"Tighten":"Loosen"} ${a==="panel"?"side panel":Jt[a].name} screw`));if(n.panel.on)return e==="remove"&&(o("panel",n.panel.screws,!1),n.panel.screws.includes(!0)||s("part","panel",0,"Take off the side panel")),e==="install"&&o("panel",n.panel.screws,!0),i;if(e==="remove")for(let a of Tn){let l=n.parts[a];!l||Nd(n,a)||(l.screws.includes(!0)?o(a,l.screws,!1):s("part",a,0,`Take out ${le[l.id].name}`))}if(e==="install"){for(let a of Tn)n.parts[a]&&o(a,n.parts[a].screws,!0);if(t==="paste")n.parts.cpu&&!n.parts.cooler&&!n.paste&&s("paste","cpu",0,"Spread thermal paste");else if(t==="panel")n.parts.case&&s("slot","panel",0,"Fit the side panel");else if(t?.coolant)Ga(n)&&s("fill","cooler",0,"Squeeze in coolant");else if(t)for(let a of Tn){if(ms(n,t.id,a))continue;let l=le[t.id];if(a==="cooler"&&l.rad){let c=za(n,l);["top","front"].forEach((h,u)=>c[h]||i.push({kind:"slot",slot:a,i:u,rad:l.rad,label:`Fit ${l.name} with the radiator ${d0[h]}`}))}else s("slot",a,0,l.type==="strip"||l.type==="fan"?`Fit ${l.name}, ${Jt[a].name}`:`Fit ${l.name}`)}}if(e==="cable"){for(let a of $i(n))n.cables[a]||s("cable",a,0,`${Zn[a].tube?"Push in":"Plug in"} the ${Zn[a].name}`);for(let a of Ba(n))s("cable",ai(a),0,`Plug in the ${Jt[a].name}`);!i.length&&!n.tidy&&$i(n).length&&s("tie",null,0,"Tie the cables back")}return e==="clean"&&r?.loop&&n.coolant.murky&&s("drain","cooler",0,"Drain the loop"),e==="clean"&&n.dust.forEach((a,l)=>a&&s("dust",null,l,"Blow away dust")),i}var Ga=n=>!!Ve(n,"cooler")?.loop&&n.coolant.level<ps&&!n.coolant.murky&&$i(n).every(e=>!Zn[e].tube||n.cables[e]);function Od(n,e,t){return e!=="remove"?"":n.panel.on?"The side panel is in the way.":Nd(n,t)||(n.parts[t]?.screws.includes(!0)?"It wobbles, but something is holding it.":"")}var m0=n=>n==="sleeves"||n==="hub"||!!n?.startsWith("strip")||!!n?.startsWith("led-"),Fa=n=>Object.assign(n.coolant,{level:0,murky:!1,tested:!1});function Fd(n,e,t,i){let{kind:s,slot:r,i:o}=t;if(e.on=!1,r!=="panel"&&["part","slot","paste","cable","fill","drain"].includes(s)&&!m0(r)&&Object.assign(e,{verified:!1,score:0}),s==="screw"){let a=r==="panel"?e.panel.screws:e.parts[r].screws,l=!a[o];n.tools.includes("auto")?a.fill(l):a[o]=l}if(s==="part"&&r==="panel")e.panel.on=!1;else if(s==="part"){let{id:a,broken:l,used:c}=e.parts[r];delete e.parts[r];for(let u of Object.keys(Zn))(Zn[u].from===r||Zn[u].to===r)&&delete e.cables[u];for(let u of Object.keys(e.cables))(u===ai(r)||u.startsWith("led-")&&(r==="board"||r==="hub"))&&delete e.cables[u];(le[a].loop||le[a].water)&&Fa(e),e.tidy=!1,(r==="cooler"||r==="cpu")&&(e.paste=!1);let h={id:a,broken:l,used:c};return n.items.push(h),h}if(s==="slot"&&r==="panel"?e.panel={on:!0,screws:[!1,!1]}:s==="slot"&&(n.items.splice(n.items.indexOf(i),1),e.parts[r]={...i,screws:Array(Bd(i.id,r)).fill(!1)},le[i.id].rad&&(e.parts[r].at=["top","front"][o]),le[i.id].water&&Fa(e),e.tidy=!1),s==="paste"&&(e.paste=!0),s==="cable"){for(let a of n.tools.includes("cables")?[...$i(e),...Ba(e).map(ai)]:[r])e.cables[a]=!0;e.tidy=!1}return s==="tie"&&(e.tidy=!0),s==="fill"&&Object.assign(e.coolant,{color:i.coolant,level:e.coolant.level+1,tested:!1}),s==="drain"&&Fa(e),s==="dust"&&(n.tools.includes("blower")?e.dust.fill(!1):e.dust[o]=!1),null}function kd(n){let e=Ws(n);return n.on=e.ok,n.verified=e.ok,e}var li=(n,e)=>Object.keys(le).filter(t=>le[t].type===n&&le[t].level<=e),Bd=(n,e)=>Jt[e].screws+(le[n].loop?5:le[n].rad?2:0),bh=(n,e,t,i)=>({id:n,broken:!1,used:t,screws:Array(Bd(n,e)).fill(!0),...i?{at:i}:{}}),vr=n=>!le[n].loop&&!le[n].water,Mh=n=>{for(let e of[...$i(n),...Ba(n).map(ai)])n.cables[e]=!0};function Mo(n,e,t=!0){for(;;){let i=yh(),s=(c,h)=>{if(ms(i,h,c))return!1;let u=le[h].rad?za(i,le[h]):null;return i.parts[c]=bh(h,c,t,u&&Ht(["top","front"].filter(d=>!u[d]),e)),!0},r=c=>Ht(li(c,n).filter(vr),e),o=r("ram");if(!["case","psu","board","cpu","cooler","ram1","ssd","gpu"].every(c=>s(c,c==="ram1"?o:r(Jt[c].type))))continue;e()<.6&&s("ram2",o);let l=r("fan");if(s("fan1",l),e()<.6&&s("fan2",l),e()<.3&&s("fan3",l),n>=3&&e()<.25&&(s("strip1",r("strip")),bo(i,"strip1")&&delete i.parts.strip1),i.tidy=e()<.5,i.glow={color:Ht(Object.keys(hs).filter(c=>c!=="Off"),e),effect:Ht(["static","static","rainbow","cycle"],e),fault:""},i.panel={on:!0,screws:[!0,!0]},i.paste=!0,Mh(i),t&&(i.dust=i.dust.map(()=>e()<.3)),Ws({...i,dust:Array(Ad).fill(!0)}).ok)return i}}function Hn(n,e){let t={...n,parts:{},cables:{},paste:!0},i=s=>s in e?e[s]:n.parts[s]?.id;for(let s of Tn){let r=i(s);if(!r)continue;if(ms(t,r,s))return null;let o=n.parts[s];if(o?.id===r)t.parts[s]={...o};else{let a;if(le[r].rad){let l=za(t,le[r]),c=le[i("gpu")]?.length>le[t.parts.case.id].maxGpu-vh,h=["ram1","ram2"].some(u=>le[i(u)]?.tall>50);if(a=!l.top&&!i("fan3")&&!h?"top":!l.front&&!i("fan1")&&!i("fan2")&&!c?"front":null,!a)return null}t.parts[s]=bh(r,s,!1,a)}}return Ve(t,"cooler")?.loop&&(t.coolant={color:"clear",level:ps,murky:!1,tested:!0}),Mh(t),Ws(t).ok?t:null}var br=(n,e)=>yd(n,e,h0(n)),g0=["case","cooler","fans","ram","sleeves"];function zd(n,e,t,i,s=g0){let r=gi[e],o=r.body&&[...r.body,...r.accent],a={},l=d=>Hn(n,{...a,...d}),c=d=>le[a[d]||n.parts[d]?.id];for(let d of s){let p={fans:"fan",sleeves:"sleeve"}[d]||d,f=d==="fans"?Hs.filter(y=>n.parts[y]):d==="ram"?["ram1","ram2"].filter(y=>n.parts[y]):[d];if(!o||!f.length||f.every(y=>c(y)&&o.includes(c(y).tones[0])))continue;let _=y=>["sleeves","fans"].includes(d)&&r.accent.includes(le[y].tones[0])?0:1,m=li(p,t).filter(vr).filter(y=>o.includes(le[y].tones[0])&&(p!=="ram"||le[y].gb>=c(f[0]).gb)&&(e!=="ghost"||!le[y].leds)&&(p!=="cooler"||le[y].resist<=c("cooler").resist+.02)).sort((y,E)=>_(y)-_(E)||le[y].price-le[E].price).find(y=>l(Object.fromEntries(f.map(E=>[E,y]))));if(m)for(let y of f)a[y]=m}if(e!=="ghost"){let d=li("strip",t).filter(p=>le[p].plug===5&&le[p].leds<40)[0];if(d){for(let p of zs)n.parts[p]&&le[n.parts[p].id].plug===12&&(a[p]=d);for(let p of r.body?["strip2"]:zs)n.parts[p]||(a[p]=d);!c("board").argb&&!n.parts.hub&&(a.hub="hub")}}else for(let d of zs)n.parts[d]&&(a[d]=null);let h=l({});if(!h)return null;Object.assign(h,{tidy:!0,glow:{color:r.light?Ht(r.light,i):"Ice white",effect:r.effects[0],fault:""}});let u=Ht(Object.keys(vo).filter(d=>vo[d].ok(h)),i);return{plan:a,glow:h.glow,wish:u,score:br(h,{theme:e,wish:u}).total,next:h}}var x0=[...["psu","cpu","ram1","gpu","ssd","cooler","board"].map(n=>({slot:n})),...["main","cpu","gpu","fan"].map(n=>({cable:n})),{paste:!0}],Sd=[{low:!0},{slot:"cooler"}];function gh(n,e,t,i){let r=[...Ve(n,"cooler").rad&&!Ve(n,"cooler").loop?[...Sd,...Sd]:[],...x0].filter(a=>(a.cable?n.cables[a.cable]:a.slot!=="board"||t>=5)&&(!a.low||!n.parts.fan1&&!n.parts.fan2)),o=0;for(let a=0;a<e;a++){let[l]=r.splice(Math.floor(i()*r.length),1);if(!l)break;l.low&&(n.parts.cooler.at="low"),l.slot&&!n.parts[l.slot].broken&&(n.parts[l.slot].broken=!0,o+=Ve(n,l.slot).price),l.cable&&delete n.cables[l.cable],l.paste&&(n.paste=!1)}return o}var Gd=n=>Tn.reduce((e,t)=>e+(Ve(n,t)?.price||0),0),Gs=n=>Object.values(n).reduce((e,t)=>e+(le[t]?.price||0),0),ka=n=>Math.ceil(n/5)*5,Hd=n=>n>=1e3?`${n/1e3} TB`:`${n} GB`,fs={virus:{level:1,xp:40,days:2,make(n){return n.virus=!0,{pay:70,goals:{virus:!0}}}},dust:{level:1,xp:45,days:2,make(n){return n.dust.fill(!0),{pay:80,goals:{clean:!0}}}},ram:{level:1,xp:55,days:3,make(n){delete n.parts.ram2;let e=Ve(n,"ram1");return{words:{now:e.gb,goal:e.gb*2},pay:60+e.price*1.2,plan:{ram2:n.parts.ram1.id},goals:{ram:e.gb*2}}}},storage:{level:2,xp:60,days:3,make(n,e,t){let i=li("ssd",e).filter(r=>le[r].gb>Ve(n,"ssd").gb);if(!i.length)return null;let s=Ht(i,t);return{words:{goal:Hd(le[s].gb)},pay:65+le[s].price*1.1,plan:{ssd:s},goals:{storage:le[s].gb}}}},tuneup:{level:2,xp:75,days:2,make(n){return n.virus=!0,n.dust.fill(!0),{pay:135,goals:{virus:!0,clean:!0}}}},replace:{level:2,xp:70,days:3,make(n,e,t){let i=Ht(["gpu","psu","ssd","cooler"],t);n.parts[i].broken=!0;let s=Ve(n,i);return{words:{part:Jt[i].name,name:s.name},pay:75+s.price*1.1,plan:{[i]:n.parts[i].id}}}},diagnose:{level:2,xp:100,days:3,make(n,e,t){let i=gh(n,1,e,t),{light:s}=Ws(n);return{mail:s==="cpu"?"cpuLight":s,pay:120,refund:i,vague:!0}}},hot:{level:3,xp:90,days:3,make(n,e){let t=Hn(n,{cooler:"puck"});if(!t)return null;Object.assign(n,{parts:t.parts,cables:t.cables});for(let r of["fan2","fan3"])delete n.parts[r],delete n.cables[ai(r)];if(!Ws(n).ok)return null;let i=null;for(let r of li("cooler",e).filter(vr)){let o=Ve(n,"board").fans>1?{cooler:r,fan2:"breeze"}:{cooler:r},a=Hn(n,o);a&&(!i||ds(a)<i.temp)&&(i={plan:o,temp:ds(a)})}let s=i&&i.temp+3;return!i||ds(n)-s<6?null:{words:{goal:s},pay:95+Gs(i.plan)*1.15,plan:i.plan,goals:{temp:s}}}},loud:{level:3,xp:95,days:3,make(n,e){let t=Hn(n,{cooler:"puck"});if(!t)return null;Object.assign(n,{parts:t.parts,cables:t.cables});let i=(a,l=li(a,e))=>l.sort((c,h)=>le[c].noise-le[h].noise),s={};for(let a of Hs)n.parts[a]&&([s[a]]=i("fan"));s.cooler=i("cooler").filter(a=>vr(a)&&le[a].noise).find(a=>Hn(n,{...s,cooler:a}));let r=s.cooler&&Hn(n,s),o=r&&yr(r)+1;return!r||yr(n)-o<3?null:{words:{goal:o},pay:100+Gs(s)*1.15,plan:s,goals:{noise:o}}}},cpu:{level:3,xp:130,days:4,make(n,e,t){let i=Ve(n,"cpu"),s=[];for(let o of li("cpu",e)){let a=le[o];if(a.speed<i.speed*1.2)continue;let l={cpu:o};if(a.socket!==i.socket){let c=li("board",e).filter(u=>le[u].socket===a.socket&&le[u].fans>=Hs.filter(d=>n.parts[d]).length)[0],h=c&&li("ram",e).find(u=>le[u].ram===le[c].ram&&le[u].gb>=Ve(n,"ram1").gb);if(!h)continue;l={cpu:o,board:c,ram1:h,...n.parts.ram2?{ram2:h}:{}}}Hn(n,l)&&s.push(l)}if(!s.length)return null;let r=Ht(s,t);return{words:{goal:le[r.cpu].speed,name:i.name},pay:120+(r.board?70:0)+Gs(r)*1.06,plan:r,goals:{cpu:le[r.cpu].speed}}}},case:{level:3,xp:150,days:4,make(n,e,t){let i=li("case",e).filter(r=>le[r].look>Ve(n,"case").look&&Hn(n,{case:r}));if(!i.length)return null;let s=Ht(i,t);return{words:{goal:"\u2605".repeat(le[s].look)},pay:190+le[s].price*1.1,plan:{case:s},goals:{look:le[s].look}}}},build:{level:3,xp:160,days:5,make(n,e,t){let i=Mo(e,t,!1),s={score:Math.floor(us(i)*.95/50)*50,ram:Vs(i),storage:Ve(i,"ssd").gb},r=Object.fromEntries(Tn.filter(o=>i.parts[o]).map(o=>[o,i.parts[o].id]));if(e>=5&&t()<.4)s.noise=yr(i)+1;else if(e>=5&&t()<.6){let o=Ht(Object.keys(gi),t),a=zd(i,o,e,t);if(a?.score>=65){Object.assign(r,a.plan);for(let l of Object.keys(r))r[l]||delete r[l];return Object.assign(s,{style:{theme:o,wish:a.wish},score:Math.floor(us(a.next)*.95/50)*50,ram:Vs(a.next)}),{mail:"showpiece",words:Vd(o,a.wish),pay:Gs(r)*1.03+260,plan:r,glow:a.glow,goals:s,fresh:!0}}}return{pay:Gd(i)*1.03+180,plan:r,goals:s,fresh:!0}}},double:{level:4,xp:150,days:4,make(n,e,t){return{refund:gh(n,2,e,t),pay:190,vague:!0}}},score:{level:4,xp:130,days:4,make(n,e,t){let i=li("gpu",e).filter(vr).map(a=>[a,Hn(n,{gpu:a})]).filter(([,a])=>a&&us(a)>us(n)*1.1);if(!i.length)return null;let[s,r]=Ht(i,t),o=Math.floor(us(r)*.98/50)*50;return{words:{now:us(n).toLocaleString("en-US"),goal:o.toLocaleString("en-US")},pay:110+le[s].price*1.08,plan:{gpu:s},goals:{score:o}}}}},Vd=(n,e)=>({theme:gi[n].name,words:gi[n].words,wish:vo[e]?.text||"something nice inside"});function _0(n){let e=Hn(n,{cooler:"tidepool",fan3:null});return e?(Object.assign(n,{parts:e.parts,cables:e.cables,coolant:{...e.coolant,color:"pink"}}),n.parts.cooler.used=!0,!0):!1}Object.assign(fs,{style:{level:4,xp:140,days:4,make(n,e,t){let i=Ht(Object.keys(gi),t),s=zd(n,i,e,t);return!s||s.score<65||!Object.keys(s.plan).length||br(n,{theme:i,wish:s.wish}).total>=60?null:{words:Vd(i,s.wish),pay:170+Gs(s.plan)*1.1,plan:s.plan,glow:s.glow,goals:{style:{theme:i,wish:s.wish}}}}},lights:{level:4,xp:80,days:3,make(n,e,t){let i=Ht(["glowline","glowline","silk"].filter(r=>le[r].level<=e),t);if(!i)return null;for(let r of["strip1","strip2"])n.parts[r]=bh(i,r,!0);if(Bs(n).some(r=>le[n.parts[r].id].plug===5&&bo(n,r))||(Mh(n),Ai(n).over))return null;let s=Ht(["odd","half","plug"],t);return s==="plug"?delete n.cables[ai("strip2")]:n.glow.fault=s,{mail:`lights-${s}`,pay:95,goals:{lights:!0}}}},liquid:{level:5,xp:120,days:4,make(n,e,t){if(Ve(n,"cooler").rad)return null;let i=li("cooler",e).filter(r=>le[r].rad&&vr(r)).flatMap(r=>[{cooler:r},{cooler:r,fan3:null}]).filter(r=>Hn(n,r));if(!i.length)return null;let s=Ht(i,t);return{words:{name:Ve(n,"cooler").name},pay:130+Gs(s)*1.12,plan:s,goals:{liquid:!0}}}},loop:{level:8,xp:260,days:6,make(n){let e=[{cooler:"tidepool"},{cooler:"tidepool",fan3:null}].find(t=>Hn(n,t));return e?{pay:1300,plan:e,goals:{loop:!0}}:null}},loopfix:{level:8,xp:150,days:5,make(n,e,t){if(!_0(n))return null;let i=t()<.5;return i?n.coolant.murky=!0:(n.parts.cooler.screws[4+Math.floor(t()*3)]=!1,n.coolant.level=2),n.coolant.tested=!1,{mail:i?"loop-murky":"loop-leak",pay:240,goals:{loop:!0}}}}});var y0=Object.keys(fs),v0=["virus","dust","tuneup","diagnose","replace"];function b0(n,e,t){let i=[...n.inbox,...n.jobs].map(r=>r.name),s=Object.keys(_r).filter(r=>_r[r].likes.includes(e)&&!i.includes(r)&&(n.regulars[r]?.bad||0)<2);return s.length&&t()<.4?Ht(s,t):Ht(ph.filter(r=>!i.includes(r)),t)}var Wd=n=>Tn.filter(e=>n.parts[e]?.broken);function Sh(n,e,t=Math.random,i=!1){let s=ci(n);for(;;){let r=Mo(s,t),o=fs[e].make(r,s,t);if(!o){t()<.03&&(e="virus");continue}let{fresh:a,words:l={},mail:c=e,...h}=o,u=a?yh():r,d=Object.fromEntries(Tn.filter(E=>u.parts[E]).map(E=>[E,u.parts[E].id])),p=b0(n,e,t),f=E=>E.replace(/\{(\w+)\}/g,(w,T)=>l[T]),[_,x]=Ht(fd[c],t).map(f),m={id:n.nextId++,type:e,name:p,subject:_,goals:{},refund:0,plan:{},...h,days:fs[e].days,xp:fs[e].xp,arrived:n.day,pc:u,before:d,brokenBefore:Wd(u)};m.pay=ka(m.pay),m.deposit=Gs(m.plan),i&&s>=2&&v0.includes(e)&&t()<.35&&(m.rush={by:Ht([12,13,14,15,16],t)*60,extra:ka((m.pay-m.deposit)*.4)},m.days=0,x+=` I need it back today by ${$s(m.rush.by)}. I will pay extra.`);let y=_r[p];if(y){let E=n.regulars[p]?.last;x=[y.hello,E&&(E>=4?y.warm:y.cold),x,y.bye].filter(Boolean).join(" ")}return m.text=x,m}}var $s=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`;function M0({pc:n,before:e,goals:t}){let i=l=>le[e[l]],s=t.style||t.liquid||t.loop,r=(l,c,h)=>h.reduce((u,d)=>u+(l(d)?.[c]||0),0),o=l=>Ve(n,l),a=(l,...c)=>r(o,l,c)>=r(i,l,c);return a("speed","cpu")&&a("speed","gpu")&&a("gb","ssd")&&a("gb","ram1","ram2")&&(t.noise||t.style||a("price","psu"))&&(t.noise||t.temp||t.cpu||s||a("price","cooler"))&&(t.cpu||a("price","board"))&&(t.look||t.style||a("price","case"))&&(t.noise||s||Hs.filter(l=>n.parts[l]).length>=Hs.filter(l=>e[l]).length)}function wh(n){let{pc:e,goals:t,before:i,type:s}=n,r=[],o=(a,l)=>r.push({text:a,ok:!!l,must:!0});if(t.virus&&o("No viruses",!e.virus),t.clean&&o("No dust",!e.dust.includes(!0)),t.ram&&o(`At least ${t.ram} GB of memory`,Vs(e)>=t.ram),t.storage&&o(`At least ${Hd(t.storage)} of storage`,(Ve(e,"ssd")?.gb||0)>=t.storage),t.cpu&&o(`Processor speed of ${t.cpu} or more`,(Ve(e,"cpu")?.speed||0)>=t.cpu),t.look&&o(`Case with ${"\u2605".repeat(t.look)} looks or better`,(Ve(e,"case")?.look||0)>=t.look),t.score&&o(`FrameMark score of ${t.score.toLocaleString("en-US")} or more`,e.score>=t.score),t.style){let a=br(e,t.style).total;o(`${gi[t.style.theme].name} style of 60 or more (now ${a})`,a>=60)}return t.lights&&o("Every light working, and in step",!e.glow.fault&&!Ai(e).dark&&Ai(e).lit.length),t.liquid&&o("Liquid cooling fitted",Ve(e,"cooler")?.rad),t.loop&&(o("Cooled by a water loop",Ve(e,"cooler")?.loop),o("Loop left full overnight without a drip",e.coolant.tested)),t.temp&&o(`${t.temp} \xB0C or cooler`,e.verified&&ds(e)<=t.temp),t.noise&&o(`${t.noise} dB or quieter`,e.verified&&yr(e)<=t.noise),o("Seen starting up properly",e.verified),Object.keys(i).length&&o("No part swapped for a weaker one",M0(n)),o("Every screw tight",!p0(e)),o("Side panel on",e.panel.on),!t.clean&&Object.keys(i).length&&r.push({text:"Extra star: leave it free of dust",ok:!e.dust.includes(!0),must:!1}),r}function ci(n){return Rd.filter(e=>n.xp>=e).length}var Xd=n=>Rd[ci(n)]??null,Mr=n=>n.tools.includes("shelf")?5:3,So=(n,e)=>e.due-n.day,Sr=(n,e)=>!!e.rush&&(n.day>e.arrived||n.time>e.rush.by),Th=n=>Math.round(le[n.id].price*(n.used?.25:.8));function Eh(n=Math.random,e=!1){let t={v:2,relaxed:e,day:1,time:xh,cash:300,xp:0,ratings:[],regulars:{},notes:[],inbox:[],jobs:[],market:[],items:[],orders:[],tools:[],bench:null,nextId:1,today:{cash:300,done:0}};for(let i of["virus","dust","ram"])t.inbox.push(Sh(t,i,n));return t}function wd(n){let e=({pc:t})=>Object.values(t.parts).every(i=>le[i.id]);for(let t of["inbox","jobs","market"])n[t]=n[t].filter(e);return n.items=n.items.filter(t=>le[t.id]),n.orders=n.orders.filter(t=>le[t]),n.jobs.some(t=>t.id===n.bench)||(n.bench=n.jobs[0]?.id??null),n}function $d(n,e=Math.random){if(n?.v===2){for(let h of[...n.inbox,...n.jobs,...n.market]){let u=yh();for(let d of["tidy","glow","coolant"])h.pc[d]??=u[d];h.brokenBefore??=Wd(h.pc)}return wd(n)}if(n?.v!==1)return null;let{day:t,cash:i,xp:s,ratings:r,tools:o,items:a,orders:l}=n,c={...Eh(e),day:t,cash:i,xp:s,ratings:r,tools:o,items:a,orders:l,today:{cash:i,done:0}};wd(c),c.inbox=[];for(let h of["virus","dust","ram"])c.inbox.push(Sh(c,h,e));return c}function qd(n,e){if(n.jobs.length>=Mr(n))return"Your shelf is full.";let t=n.inbox.findIndex(s=>s.id===e);if(Sr(n,n.inbox[t]))return"Too late for that one. They found someone else.";let[i]=n.inbox.splice(t,1);return i.due=n.day+i.days,n.cash+=i.deposit,n.jobs.push(i),n.bench??=i.id,""}function Yd(n,e,t){let i=e.reduce((s,r)=>s+le[r].price,0)+_h[t].price;return n.cash-i<bd?`That would take you past your ${-bd} dollar overdraft.`:(n.cash-=i,t==="fast"?n.items.push(...e.map(s=>({id:s,broken:!1,used:!1}))):n.orders.push(...e),"")}function Zd(n,e){n.cash+=Th(e),n.items.splice(n.items.indexOf(e),1)}function Jd(n,e){return n.cash<xr[e].price?"You cannot afford that yet.":(n.cash-=xr[e].price,n.tools.push(e),"")}var wo=n=>ka(Gd(n)*.62);function Td(n,e=Math.random){let t=ci(n),i=Mo(t,e),s=wo(i),r=e();return gh(i,r<.15?0:r<.55?1:r<.85?2:3,t,e),i.virus=e()<.3,i.dust=i.dust.map(()=>e()<.6),{id:n.nextId++,seller:Ht(ph,e),note:Ht(pd,e),price:ka(s*(.5+e()*.35)),arrived:n.day,pc:i}}function Kd(n,e){let t=n.market.find(i=>i.id===e);return n.jobs.length>=Mr(n)?"Your shelf is full.":n.cash<t.price?"You cannot afford that.":(n.cash-=t.price,n.market.splice(n.market.indexOf(t),1),n.jobs.push({id:e,type:"flip",name:"Your own",subject:`PC from ${t.seller}`,text:`\u201C${t.note}\u201D`,goals:{virus:!0},before:{},plan:{},pay:0,refund:0,deposit:0,paid:t.price,xp:60,due:null,pc:t.pc}),n.bench??=e,"")}function jd(n,e){n.jobs.splice(n.jobs.indexOf(e),1),n.bench===e.id&&(n.bench=n.jobs[0]?.id??null)}function Qd(n,e,t){n.ratings.push(t),_r[e.name]&&(n.regulars[e.name]={last:t,bad:(n.regulars[e.name]?.bad||0)+(t<=3?1:0)})}function ef(n,e){let t=wh(e);if(t.some(f=>f.must&&!f.ok))return null;let i=ci(n),s=f=>(jd(n,e),n.today.done+=1,{type:e.type,name:e.name,...f,level:ci(n)>i?ci(n):0});if(e.type==="flip"){let f=wo(e.pc);return n.cash+=f,n.xp+=e.xp,s({pay:f,profit:f-e.paid,xp:e.xp})}let r=Math.max(0,-So(n,e)),o=Sr(n,e),a=Math.max(1,(t.every(f=>f.ok)?5:4)-r-(o?1:0)),l=_r[e.name]&&(n.regulars[e.name]?.last||0)>=4,c=a===5?Math.round((e.pay-e.deposit)*(l?.3:.15)):0,h=e.rush&&!o?e.rush.extra:0,u=e.goals.style?br(e.pc,e.goals.style).total:0,d=Math.round(e.xp*a*(u>=90?1.5:1)/5),p=u>=75?Math.round((e.pay-e.deposit)*(u>=90?.5:.25)):0;return n.cash+=e.pay-e.deposit+e.refund+c+h+p,n.xp+=d,Qd(n,e,a),s({stars:a,pay:e.pay,refund:e.refund,tip:c,extra:h,style:u,praise:p,missed:o,late:r,xp:d})}function Ah({pc:n,before:e,brokenBefore:t=[]}){let i=(s,r)=>Tn.filter(o=>Jt[o].type===s).reduce((o,a)=>o+(le[r(a)]?.price||0),0);return[...new Set(Tn.map(s=>Jt[s].type))].reduce((s,r)=>s+Math.max(0,i(r,o=>!t.includes(o)&&e[o])-i(r,o=>!n.parts[o]?.broken&&n.parts[o]?.id)),0)}function tf(n,e){if(e.type==="flip")for(let{id:t,broken:i,used:s}of Object.values(e.pc.parts))n.items.push({id:t,broken:i,used:s});else n.cash-=e.deposit+Ah(e),Qd(n,e,1);jd(n,e)}function nf(n,e=Math.random){let t={earned:n.cash-n.today.cash,done:n.today.done,delivered:n.orders.length,mail:0,bill:0};n.day+=1,n.time=xh;for(let{pc:l}of n.jobs)!Ve(l,"cooler")?.loop||l.coolant.level<ps||(l.parts.cooler.screws.includes(!1)?(Fa(l),t.puddles=(t.puddles||0)+1):l.coolant.murky||(l.coolant.tested=!0));n.items.push(...n.orders.map(l=>({id:l,broken:!1,used:!1}))),n.orders=[],n.day%l0===0&&(t.bill=vd,n.cash-=vd),n.inbox=n.inbox.filter(l=>!l.rush&&n.day-l.arrived<3);let i=ci(n),s=y0.filter(l=>fs[l].level<=i),r=[...s,...s.filter(l=>fs[l].level>=2),...s.filter(l=>fs[l].level>=3)],o=(l,c)=>{n.inbox.push(Sh(n,l,e,c)),t.mail+=1};n.inbox.some(l=>l.type==="virus"||l.type==="dust")||o(Ht(["virus","dust"],e),!1);let a=1+Math.floor(e()*2)+(i>=4?1:0);for(let l=0;l<a&&n.inbox.length<7;l++)o(Ht(r,e),!n.relaxed);return n.market=n.market.filter(l=>n.day-l.arrived<2),i>=2&&n.market.length<2&&n.market.push(Td(n,e)),i>=4&&n.market.length<2&&e()<.5&&n.market.push(Td(n,e)),n.today={cash:n.cash,done:0},t}var As={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},kf=0,hu=1,Bf=2;var oa=1,zf=2,Qr=3,Cs=0,yn=1,ni=2,is=0,eo=1,or=2,uu=3,du=4,Gf=5;var ar=100,Hf=101,Vf=102,Wf=103,Xf=104,$f=200,qf=201,Yf=202,Zf=203,fu=204,pu=205,Jf=206,Kf=207,jf=208,Qf=209,ep=210,tp=211,np=212,ip=213,sp=214,gl=0,xl=1,_l=2,Br=3,yl=4,vl=5,bl=6,Ml=7,Zl=0,rp=1,op=2,Ui=0,aa=1,la=2,ca=3,lr=4,ha=5,ua=6,da=7;var mu=300,ss=301,Ps=302,fa=303,pa=304,zr=1e3,Pi=1001,Sl=1002,Wt=1003,Jl=1004;var gu=1005;var Un=1006,ap=1007;var cr=1008;var Xn=1009,xu=1010,_u=1011,to=1012,Kl=1013,Mi=1014,kn=1015,ln=1016,jl=1017,Ql=1018,hr=1020,yu=35902,vu=35899,bu=1021,Mu=1022,Si=1023,Li=1026,Oi=1027,ec=1028,tc=1029,Is=1030,nc=1031;var ic=1033,ma=33776,ga=33777,xa=33778,_a=33779,sc=35840,rc=35841,oc=35842,ac=35843,lc=36196,cc=37492,hc=37496,uc=37488,dc=37489,ya=37490,fc=37491,pc=37808,mc=37809,gc=37810,xc=37811,_c=37812,yc=37813,vc=37814,bc=37815,Mc=37816,Sc=37817,wc=37818,Tc=37819,Ec=37820,Ac=37821,Rc=36492,Cc=36494,Pc=36495,Ic=36283,Lc=36284,va=36285,Dc=36286;var Uo=2300,wl=2301,pl=2302,Qh=2303,eu=2400,tu=2401,nu=2402;var lp=3200;var ba=0,cp=1,rs="",Dn="srgb",Oo="srgb-linear",Fo="linear",bt="srgb";var ml=7680;var hp=519,up=512,dp=513,fp=514,Su=515,pp=516,mp=517,wu=518,Tu=519,gp=35044;var Eu="300 es",ui=2e3,Gr=2001;function w0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var T0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(T0.Float16Array=Float16Array);function E0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ko(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xp(){let n=ko("canvas");return n.style.display="block",n}var sf={},Hr=null;function Au(...n){let e="THREE."+n.shift();Hr?Hr("log",e,...n):console.log(e,...n)}function _p(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qe(...n){n=_p(n);let e="THREE."+n.shift();if(Hr)Hr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function $e(...n){n=_p(n);let e="THREE."+n.shift();if(Hr)Hr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ii(...n){let e=n.join(" ");e in sf||(sf[e]=!0,qe(...n))}function yp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var vp={[gl]:gl,[_l]:bl,[yl]:yl,[Br]:vl,[xl]:xl,[bl]:_l,[Ml]:Ml,[vl]:Br},bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rf=1234567,Io=Math.PI/180,js=180/Math.PI;function no(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function Ru(n,e){return(n%e+e)%e}function A0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function R0(n,e,t){return n!==e?(t-n)/(e-n):0}function Lo(n,e,t){return(1-t)*n+t*e}function C0(n,e,t,i){return Lo(n,e,1-Math.exp(-t*i))}function P0(n,e=1){return e-Math.abs(Ru(n,e*2)-e)}function I0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function L0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function D0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function N0(n,e){return n+Math.random()*(e-n)}function U0(n){return n*(.5-Math.random())}function O0(n){n!==void 0&&(rf=n);let e=rf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function F0(n){return n*Io}function k0(n){return n*js}function B0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function z0(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Ma(n){return Math.pow(2,Math.floor(Math.log2(n)))}function G0(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),p=r((i-e)/2),f=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*f,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*f,a*c);break;case"ZYZ":n.set(l*f,l*p,a*h,a*c);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Cu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Mp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Cu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Nc={DEG2RAD:Io,RAD2DEG:js,generateUUID:no,clamp:rt,euclideanModulo:Ru,mapLinear:A0,inverseLerp:R0,lerp:Lo,damp:C0,pingpong:P0,smoothstep:I0,smootherstep:L0,randInt:D0,randFloat:N0,randFloatSpread:U0,seededRandom:O0,degToRad:F0,radToDeg:k0,isPowerOfTwo:B0,ceilPowerOfTwo:z0,floorPowerOfTwo:Ma,setQuaternionFromProperEuler:G0,normalize:Mp,denormalize:bp},me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],f=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==p||h!==f){let x=l*d+c*p+h*f+u*_;x<0&&(d=-d,p=-p,f=-f,_=-_,x=-x);let m=1-a;if(x<.9995){let y=Math.acos(x),E=Math.sin(y);m=Math.sin(m*y)/E,a=Math.sin(a*y)/E,l=l*m+d*a,c=c*m+p*a,h=h*m+f*a,u=u*m+_*a}else{l=l*m+d*a,c=c*m+p*a,h=h*m+f*a,u=u*m+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],f=r[o+3];return e[t]=a*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-a*p,e[t+2]=c*f+h*p+a*d-l*u,e[t+3]=h*f-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),p=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(of.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(of.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Rh.copy(this).projectOnVector(e),this.sub(Rh)}reflect(e){return this.sub(Rh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rh=new P,of=new Qn,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],_=s[0],x=s[3],m=s[6],y=s[1],E=s[4],w=s[7],T=s[2],M=s[5],g=s[8];return r[0]=o*_+a*y+l*T,r[3]=o*x+a*E+l*M,r[6]=o*m+a*w+l*g,r[1]=c*_+h*y+u*T,r[4]=c*x+h*E+u*M,r[7]=c*m+h*w+u*g,r[2]=d*_+p*y+f*T,r[5]=d*x+p*E+f*M,r[8]=d*m+p*w+f*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,f=t*u+i*d+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ch.makeScale(e,t)),this}rotate(e){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ch.makeRotation(-e)),this}translate(e,t){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ch.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ch=new Je,af=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lf=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function H0(){let n={enabled:!0,workingColorSpace:Oo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?Fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Oo]:{primaries:e,whitePoint:i,transfer:Fo,toXYZ:af,fromXYZ:lf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:af,fromXYZ:lf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),n}var ut=H0();function ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function kr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wr,Tl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{wr===void 0&&(wr=ko("canvas")),wr.width=e.width,wr.height=e.height;let s=wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=wr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ko("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ji(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ji(t[i]/255)*255):t[i]=ji(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},V0=0,Vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=no(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ph(s[o].image)):r.push(Ph(s[o]))}else r=Ph(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ph(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Tl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var W0=0,Ih=new P,On=class n extends bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Pi,s=Pi,r=Un,o=cr,a=Si,l=Xn,c=n.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=no(),this.name="",this.source=new Vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ih).x}get height(){return this.source.getSize(Ih).y}get depth(){return this.source.getSize(Ih).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zr:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zr:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=mu;On.DEFAULT_ANISOTROPY=1;var Ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],_=l[2],x=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(f-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(f+x)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,w=(p+1)/2,T=(m+1)/2,M=(h+d)/4,g=(u+_)/4,S=(f+x)/4;return E>w&&E>T?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=M/i,r=g/i):w>T?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=M/s,r=S/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=g/r,s=S/r),this.set(i,s,r,t),this}let y=Math.sqrt((x-f)*(x-f)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(x-f)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},El=class extends bi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new On({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends El{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Bo=class extends On{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Al=class extends On{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,h,u,d,p,f,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,p,f,_,x)}set(e,t,i,s,r,o,a,l,c,h,u,d,p,f,_,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=f,m[11]=_,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Tr.setFromMatrixColumn(e,0).length(),r=1/Tr.setFromMatrixColumn(e,1).length(),o=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,f=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=f+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,_=c*u;t[0]=d+_*a,t[4]=f*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-f,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=f+p*a,t[1]=p+f*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,f=a*h,_=a*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=p*c-f,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,f=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=f*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,p=o*c,f=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(X0,e,$0)}lookAt(e,t,i){let s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),gs.crossVectors(i,Jn),gs.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),gs.crossVectors(i,Jn)),gs.normalize(),Ha.crossVectors(Jn,gs),s[0]=gs.x,s[4]=Ha.x,s[8]=Jn.x,s[1]=gs.y,s[5]=Ha.y,s[9]=Jn.y,s[2]=gs.z,s[6]=Ha.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],_=i[6],x=i[10],m=i[14],y=i[3],E=i[7],w=i[11],T=i[15],M=s[0],g=s[4],S=s[8],L=s[12],R=s[1],F=s[5],G=s[9],D=s[13],z=s[2],$=s[6],J=s[10],V=s[14],ee=s[3],Z=s[7],te=s[11],Te=s[15];return r[0]=o*M+a*R+l*z+c*ee,r[4]=o*g+a*F+l*$+c*Z,r[8]=o*S+a*G+l*J+c*te,r[12]=o*L+a*D+l*V+c*Te,r[1]=h*M+u*R+d*z+p*ee,r[5]=h*g+u*F+d*$+p*Z,r[9]=h*S+u*G+d*J+p*te,r[13]=h*L+u*D+d*V+p*Te,r[2]=f*M+_*R+x*z+m*ee,r[6]=f*g+_*F+x*$+m*Z,r[10]=f*S+_*G+x*J+m*te,r[14]=f*L+_*D+x*V+m*Te,r[3]=y*M+E*R+w*z+T*ee,r[7]=y*g+E*F+w*$+T*Z,r[11]=y*S+E*G+w*J+T*te,r[15]=y*L+E*D+w*V+T*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],f=e[3],_=e[7],x=e[11],m=e[15],y=l*p-c*d,E=a*p-c*u,w=a*d-l*u,T=o*p-c*h,M=o*d-l*h,g=o*u-a*h;return t*(_*y-x*E+m*w)-i*(f*y-x*T+m*M)+s*(f*E-_*T+m*g)-r*(f*w-_*M+x*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],_=e[13],x=e[14],m=e[15],y=t*a-i*o,E=t*l-s*o,w=t*c-r*o,T=i*l-s*a,M=i*c-r*a,g=s*c-r*l,S=h*_-u*f,L=h*x-d*f,R=h*m-p*f,F=u*x-d*_,G=u*m-p*_,D=d*m-p*x,z=y*D-E*G+w*F+T*R-M*L+g*S;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/z;return e[0]=(a*D-l*G+c*F)*$,e[1]=(s*G-i*D-r*F)*$,e[2]=(_*g-x*M+m*T)*$,e[3]=(d*M-u*g-p*T)*$,e[4]=(l*R-o*D-c*L)*$,e[5]=(t*D-s*R+r*L)*$,e[6]=(x*w-f*g-m*E)*$,e[7]=(h*g-d*w+p*E)*$,e[8]=(o*G-a*R+c*S)*$,e[9]=(i*R-t*G-r*S)*$,e[10]=(f*M-_*w+m*y)*$,e[11]=(u*w-h*M-p*y)*$,e[12]=(a*L-o*F-l*S)*$,e[13]=(t*F-i*L+s*S)*$,e[14]=(_*E-f*T-x*y)*$,e[15]=(h*T-u*E+d*y)*$,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,f=r*u,_=o*h,x=o*u,m=a*u,y=l*c,E=l*h,w=l*u,T=i.x,M=i.y,g=i.z;return s[0]=(1-(_+m))*T,s[1]=(p+w)*T,s[2]=(f-E)*T,s[3]=0,s[4]=(p-w)*M,s[5]=(1-(d+m))*M,s[6]=(x+y)*M,s[7]=0,s[8]=(f+E)*g,s[9]=(x-y)*g,s[10]=(1-(d+_))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Tr.set(s[0],s[1],s[2]).length(),a=Tr.set(s[4],s[5],s[6]).length(),l=Tr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xi.copy(this);let c=1/o,h=1/a,u=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,t.setFromRotationMatrix(xi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=ui,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),f,_;if(l)f=r/(o-r),_=o*r/(o-r);else if(a===ui)f=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Gr)f=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ui,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),f,_;if(l)f=1/(o-r),_=o/(o-r);else if(a===ui)f=-2/(o-r),_=-(o+r)/(o-r);else if(a===Gr)f=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Tr=new P,xi=new wt,X0=new P(0,0,0),$0=new P(1,1,1),gs=new P,Ha=new P,Jn=new P,cf=new wt,hf=new Qn,Di=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return cf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hf.setFromEuler(this),this.setFromQuaternion(hf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},q0=0,uf=new P,Er=new Qn,qi=new wt,Va=new P,To=new P,Y0=new P,Z0=new Qn,df=new P(1,0,0),ff=new P(0,1,0),pf=new P(0,0,1),mf={type:"added"},J0={type:"removed"},Ar={type:"childadded",child:null},Lh={type:"childremoved",child:null},Dh=!0,Nh=!0,mn=class n extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=no(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new Di,i=new Qn,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new Je}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=Dh,this.matrixWorldAutoUpdate=Nh,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(df,e)}rotateY(e){return this.rotateOnAxis(ff,e)}rotateZ(e){return this.rotateOnAxis(pf,e)}translateOnAxis(e,t){return uf.copy(e).applyQuaternion(this.quaternion),this.position.add(uf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(df,e)}translateY(e){return this.translateOnAxis(ff,e)}translateZ(e){return this.translateOnAxis(pf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Va.copy(e):Va.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(To,Va,this.up):qi.lookAt(Va,To,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(qi),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mf),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(J0),Lh.child=e,this.dispatchEvent(Lh),Lh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mf),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,Y0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,Z0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),f=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nh=e}};mn.DEFAULT_UP=new P(0,1,0);var dt=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},K0={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,i),m=this._getHandJoint(c,_);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},qs={h:0,s:0,l:0};function Uh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=Ru(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Uh(o,r,e+1/3),this.g=Uh(o,r,e),this.b=Uh(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Dn){function i(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dn){let i=Sp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dn){return ut.workingToColorSpace(An.copy(this),e),Math.round(rt(An.r*255,0,255))*65536+Math.round(rt(An.g*255,0,255))*256+Math.round(rt(An.b*255,0,255))}getHexString(e=Dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(An.copy(this),t);let i=An.r,s=An.g,r=An.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Dn){ut.workingToColorSpace(An.copy(this),e);let t=An.r,i=An.g,s=An.b;return e!==Dn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(qs),_i.s===0&&(_i.h=qs.h),qs.s===0&&(qs.h=_i.h);let i=Lo(_i.h,qs.h,t),s=Lo(_i.s,qs.s,t),r=Lo(_i.l,qs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new ze;ze.NAMES=Sp;var Qi=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new P,Yi=new P,Oh=new P,Zi=new P,Rr=new P,Cr=new P,gf=new P,Fh=new P,kh=new P,Bh=new P,zh=new Ut,Gh=new Ut,Hh=new Ut,zo=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),yi.subVectors(e,t),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){yi.subVectors(s,t),Yi.subVectors(i,t),Oh.subVectors(e,t);let o=yi.dot(yi),a=yi.dot(Yi),l=yi.dot(Oh),c=Yi.dot(Yi),h=Yi.dot(Oh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,f=(o*h-a*l)*d;return r.set(1-p-f,f,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(o,Zi.y),l.addScaledVector(a,Zi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return zh.setScalar(0),Gh.setScalar(0),Hh.setScalar(0),zh.fromBufferAttribute(e,t),Gh.fromBufferAttribute(e,i),Hh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(zh,r.x),o.addScaledVector(Gh,r.y),o.addScaledVector(Hh,r.z),o}static isFrontFacing(e,t,i,s){return yi.subVectors(i,t),Yi.subVectors(e,t),yi.cross(Yi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),yi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Rr.subVectors(s,i),Cr.subVectors(r,i),Fh.subVectors(e,i);let l=Rr.dot(Fh),c=Cr.dot(Fh);if(l<=0&&c<=0)return t.copy(i);kh.subVectors(e,s);let h=Rr.dot(kh),u=Cr.dot(kh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(Rr,o);Bh.subVectors(e,r);let p=Rr.dot(Bh),f=Cr.dot(Bh);if(f>=0&&p<=f)return t.copy(r);let _=p*c-l*f;if(_<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector(Cr,a);let x=h*f-p*u;if(x<=0&&u-h>=0&&p-f>=0)return gf.subVectors(r,s),a=(u-h)/(u-h+(p-f)),t.copy(s).addScaledVector(gf,a);let m=1/(x+_+d);return o=_*m,a=d*m,t.copy(i).addScaledVector(Rr,o).addScaledVector(Cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wa.copy(i.boundingBox)),Wa.applyMatrix4(e.matrixWorld),this.union(Wa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Eo),Xa.subVectors(this.max,Eo),Pr.subVectors(e.a,Eo),Ir.subVectors(e.b,Eo),Lr.subVectors(e.c,Eo),!Vh(j0,Pr,Ir,Lr,Xa)))return!1;xs.subVectors(Ir,Pr),_s.subVectors(Lr,Ir),Ys.subVectors(Pr,Lr);let t=[0,-xs.z,xs.y,0,-_s.z,_s.y,0,-Ys.z,Ys.y,xs.z,0,-xs.x,_s.z,0,-_s.x,Ys.z,0,-Ys.x,-xs.y,xs.x,0,-_s.y,_s.x,0,-Ys.y,Ys.x,0];return Vh(t,Pr,Ir,Lr,Xa)?($a.crossVectors(xs,_s),t=[$a.x,$a.y,$a.z],Vh(t,Pr,Ir,Lr,Xa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new P,new P,new P,new P,new P,new P,new P,new P],vi=new P,Wa=new Vn,Pr=new P,Ir=new P,Lr=new P,xs=new P,_s=new P,Ys=new P,Eo=new P,Xa=new P,$a=new P,Zs=new P,j0=[1,0,0,0,1,0,0,0,1];function Vh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Zs.fromArray(n,r);let a=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=e.dot(Zs),c=t.dot(Zs),h=i.dot(Zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var nn=new P,qa=new me,Q0=0,Nn=class extends bi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gp,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=e!==void 0?Cu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)qa.fromBufferAttribute(this,t),qa.applyMatrix3(e),this.setXY(t,qa.x,qa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mp(e,this.array)}};var $r=class extends Nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var qr=class extends Nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var xt=class extends Nn{constructor(e,t,i){super(new Float32Array(e),t,i)}},eg=new Vn,Ao=new P,Wh=new P,vs=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):eg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);let t=Ao.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ao,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(Wh)),this.expandByPoint(Ao.copy(e.center).sub(Wh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tg=0,hi=new wt,Xh=new mn,Dr=new P,Kn=new Vn,Ro=new Vn,Ri=new P,Ya=new P,Za=new P,gn=class n extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=no(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(w0(e)?qr:$r)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return Xh.lookAt(e),Xh.updateMatrix(),this.applyMatrix4(Xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ya.addVectors(this.boundingBox.min,Kn.min),Za.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(Ya),this.boundingBox.expandByPoint(Za)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?(Ya.addVectors(Kn.min,Ro.min),Za.addVectors(Kn.max,Ro.max),Kn.expandByPoint(Ya),Kn.expandByPoint(Za)):(Kn.expandByPoint(Ro.min),Kn.expandByPoint(Ro.max))}Kn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ri.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ri));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ri.fromBufferAttribute(a,c),l&&(Dr.fromBufferAttribute(e,c),Ri.add(Dr)),s=Math.max(s,i.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new P,l[L]=new P;let h=new P,u=new P,d=new P,p=new me,f=new me,_=new me,x=new P,m=new P;function y(L,R,F){c[L]=c[R]=c[F]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,F),p.fromBufferAttribute(r,L),f.fromBufferAttribute(r,R),_.fromBufferAttribute(r,F),u.sub(h),d.sub(h),f.sub(p),_.sub(p);let G=1/(f.x*_.y-_.x*f.y);isFinite(G)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(G),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(G),a[L].add(x),a[R].add(x),a[F].add(x),l[L].add(m),l[R].add(m),l[F].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,R=E.length;L<R;++L){let F=E[L],G=F.start,D=F.count;for(let z=G,$=Math.min(e.count,G+D);z<$;z+=3)y(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let w=new P,T=new P,M=new P,g=new P;function S(L){M.fromBufferAttribute(s,L),g.copy(M);let R=a[L];w.copy(R),w.sub(M.multiplyScalar(M.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(g.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(g,w).normalize()),T.crossVectors(g,R);let G=T.dot(l[L])<0?-1:1;o.setXYZW(L,w.x,w.y,w.z,G)}for(let L=0,R=i.count;L<R;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),_=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,f),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,x),a.add(h),l.add(h),c.add(h),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ri.fromBufferAttribute(e,t),Ri.normalize(),e.setXYZ(t,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let _=0,x=l.length;_<x;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let m=0;m<h;m++)d[f++]=c[p++]}return new Nn(d,h,u)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $h=new P,ng=new P,ig=new Je,jn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=$h.subVectors(i,t).cross(ng.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta($h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ig.getNormalMatrix(e),s=this.coplanarPoint($h).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sg=0,es=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=no(),this.name="",this.type="Material",this.blending=eo,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=pu,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ml,this.stencilZFail=ml,this.stencilZPass=ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new jn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ki=new P,qh=new P,Ja=new P,Ka=new P,Qs=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){qh.copy(e).add(t).multiplyScalar(.5),Ja.copy(t).sub(e).normalize(),Ka.copy(this.origin).sub(qh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ja),a=Ka.dot(this.direction),l=-Ka.dot(Ja),c=Ka.lengthSq(),h=Math.abs(1-o*o),u,d,p,f;if(h>0)if(u=o*l-a,d=o*a-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let _=1/h;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qh).addScaledVector(Ja,d),p}intersectSphere(e,t){if(e.radius<0)return null;Ki.subVectors(e.center,this.origin);let i=Ki.dot(this.direction),s=Ki.dot(Ki)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,p=e.z-o.z,f=t.x-o.x,_=t.y-o.y,x=t.z-o.z,m=i.x-o.x,y=i.y-o.y,E=i.z-o.z,w=Math.abs(l),T=Math.abs(c),M=Math.abs(h),g,S,L,R,F,G,D,z,$,J,V,ee;if(w>=T&&w>=M?(L=l,G=u,$=f,ee=m,l>=0?(g=c,S=h,R=d,F=p,D=_,z=x,J=y,V=E):(g=h,S=c,R=p,F=d,D=x,z=_,J=E,V=y)):T>=M?(L=c,G=d,$=_,ee=y,c>=0?(g=h,S=l,R=p,F=u,D=x,z=f,J=E,V=m):(g=l,S=h,R=u,F=p,D=f,z=x,J=m,V=E)):(L=h,G=p,$=x,ee=E,h>=0?(g=l,S=c,R=u,F=d,D=f,z=_,J=m,V=y):(g=c,S=l,R=d,F=u,D=_,z=f,J=y,V=m)),L===0)return null;let Z=g/L,te=S/L,Te=1/L,Re=R-Z*G,et=F-te*G,N=D-Z*$,q=z-te*$,de=J-Z*ee,ve=V-te*ee,ue=de*q-ve*N,Le=Re*ve-et*de,Et=N*et-q*Re;if(s){if(ue<0||Le<0||Et<0)return null}else if((ue<0||Le<0||Et<0)&&(ue>0||Le>0||Et>0))return null;let Oe=ue+Le+Et;if(Oe===0)return null;let Qe=Te*(ue*G+Le*$+Et*ee);return(Oe>0?Qe<0:Qe>0)?null:this.at(Qe/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xf=new wt,Js=new Qs,ja=new vs,_f=new P,Qa=new P,el=new P,tl=new P,yf=new P,vf=new P,bf=new P,nl=new me,il=new me,sl=new me,Yh=new Ut,rl=new Ut,Mf=new P,ol=new P,Ke=class extends mn{constructor(e=new gn,t=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){rl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Yh.fromBufferAttribute(o[c],t),a?rl.addScaledVector(Yh,u):rl.addScaledVector(Yh.sub(i),u))}i.add(rl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ja.copy(i.boundingSphere),ja.applyMatrix4(r),Js.copy(e.ray).recast(e.near),!(ja.containsPoint(Js.origin)===!1&&(Js.intersectSphere(ja,_f)===null||Js.origin.distanceToSquared(_f)>(e.far-e.near)**2))&&(xf.copy(r).invert(),Js.copy(e.ray).applyMatrix4(xf),!(i.boundingBox!==null&&Js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Js)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,_=d.length;f<_;f++){let x=d[f],m=o[x.materialIndex],y=Math.max(x.start,p.start),E=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let w=y,T=E;w<T;w+=3){let M=a.getX(w),g=a.getX(w+1),S=a.getX(w+2);s=al(this,m,e,i,c,h,u,M,g,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let f=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let x=f,m=_;x<m;x+=3){let y=a.getX(x),E=a.getX(x+1),w=a.getX(x+2);s=al(this,o,e,i,c,h,u,y,E,w),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,_=d.length;f<_;f++){let x=d[f],m=o[x.materialIndex],y=Math.max(x.start,p.start),E=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let w=y,T=E;w<T;w+=3){let M=w,g=w+1,S=w+2;s=al(this,m,e,i,c,h,u,M,g,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let f=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let x=f,m=_;x<m;x+=3){let y=x,E=x+1,w=x+2;s=al(this,o,e,i,c,h,u,y,E,w),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function rg(n,e,t,i,s,r,o,a){let l;if(e.side===yn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Cs,a),l===null)return null;ol.copy(a),ol.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ol);return c<t.near||c>t.far?null:{distance:c,point:ol.clone(),object:n}}function al(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Qa),n.getVertexAttribute("position",l,el),n.getVertexAttribute("position",c,tl);let h=rg(n,e,t,i,Qa,el,tl,Mf);if(h){let u=new P;zo.getBarycoord(Mf,Qa,el,tl,u),s&&(n.getVertexAttribute("uv",a,nl),n.getVertexAttribute("uv",l,il),n.getVertexAttribute("uv",c,sl),h.uv=new me().addScaledVector(nl,u.x).addScaledVector(il,u.y).addScaledVector(sl,u.z)),r&&(n.getVertexAttribute("uv1",a,nl),n.getVertexAttribute("uv1",l,il),n.getVertexAttribute("uv1",c,sl),h.uv1=new me().addScaledVector(nl,u.x).addScaledVector(il,u.y).addScaledVector(sl,u.z)),o&&(n.getVertexAttribute("normal",a,yf),n.getVertexAttribute("normal",l,vf),n.getVertexAttribute("normal",c,bf),h.normal=new P().addScaledVector(yf,u.x).addScaledVector(vf,u.y).addScaledVector(bf,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};zo.getNormal(Qa,el,tl,d.normal),h.face=d,h.barycoord=u}return h}var Go=class extends On{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Wt,h=Wt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yr=class extends Nn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Nr=new wt,Sf=new wt,ll=[],wf=new Vn,og=new wt,Co=new Ke,Po=new vs,Ho=class extends Ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,og)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Nr),wf.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(wf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Nr),Po.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(i),e.ray.intersectsSphere(Po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nr),Sf.multiplyMatrices(i,Nr),Co.matrixWorld=Sf,Co.raycast(e,ll);for(let o=0,a=ll.length;o<a;o++){let l=ll[o];l.instanceId=r,l.object=this,t.push(l)}ll.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Go(new Float32Array(s*this.count),s,this.count,ec,kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ks=new vs,ag=new me(.5,.5),cl=new P,bs=class{constructor(e=new jn,t=new jn,i=new jn,s=new jn,r=new jn,o=new jn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ui,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],f=r[8],_=r[9],x=r[10],m=r[11],y=r[12],E=r[13],w=r[14],T=r[15];if(s[0].setComponents(c-o,p-h,m-f,T-y).normalize(),s[1].setComponents(c+o,p+h,m+f,T+y).normalize(),s[2].setComponents(c+a,p+u,m+_,T+E).normalize(),s[3].setComponents(c-a,p-u,m-_,T-E).normalize(),i)s[4].setComponents(l,d,x,w).normalize(),s[5].setComponents(c-l,p-d,m-x,T-w).normalize();else if(s[4].setComponents(c-l,p-d,m-x,T-w).normalize(),t===ui)s[5].setComponents(c+l,p+d,m+x,T+w).normalize();else if(t===Gr)s[5].setComponents(l,d,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(e){Ks.center.set(0,0,0);let t=ag.distanceTo(e.center);return Ks.radius=.7071067811865476+t,Ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(cl.x=s.normal.x>0?e.max.x:e.min.x,cl.y=s.normal.y>0?e.max.y:e.min.y,cl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tf=new wt,Rl=class n{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Tf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new bs),i[s].setFromProjectionMatrix(Tf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new bs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Vo=class extends On{constructor(e=[],t=ss,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wo=class extends On{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ts=class extends On{constructor(e,t,i=Mi,s,r,o,a=Wt,l=Wt,c,h=Li,u=1){if(h!==Li&&h!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xo=class extends ts{constructor(e,t=Mi,i=ss,s,r,o=Wt,a=Wt,l,c=Li){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$o=class extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rn=class n extends gn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,i,t,e,o,r,0),f("z","y","x",1,-1,i,t,-e,o,r,1),f("x","z","y",1,1,e,i,t,s,o,2),f("x","z","y",1,-1,e,i,-t,s,o,3),f("x","y","z",1,-1,e,t,i,s,r,4),f("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2));function f(_,x,m,y,E,w,T,M,g,S,L){let R=w/g,F=T/S,G=w/2,D=T/2,z=M/2,$=g+1,J=S+1,V=0,ee=0,Z=new P;for(let te=0;te<J;te++){let Te=te*F-D;for(let Re=0;Re<$;Re++){let et=Re*R-G;Z[_]=et*y,Z[x]=Te*E,Z[m]=z,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[x]=0,Z[m]=M>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Re/g),u.push(1-te/S),V+=1}}for(let te=0;te<S;te++)for(let Te=0;Te<g;Te++){let Re=d+Te+$*te,et=d+Te+$*(te+1),N=d+(Te+1)+$*(te+1),q=d+(Te+1)+$*te;l.push(Re,et,q),l.push(et,N,q),ee+=6}a.addGroup(p,ee,L),p+=ee,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var qo=class n extends gn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,h=new me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(a,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ms=class n extends gn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,_=[],x=i/2,m=0;y(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(p,2));function y(){let w=new P,T=new P,M=0,g=(t-e)/i;for(let S=0;S<=r;S++){let L=[],R=S/r,F=R*(t-e)+e;for(let G=0;G<=s;G++){let D=G/s,z=D*l+a,$=Math.sin(z),J=Math.cos(z);T.x=F*$,T.y=-R*i+x,T.z=F*J,u.push(T.x,T.y,T.z),w.set($,g,J).normalize(),d.push(w.x,w.y,w.z),p.push(D,1-R),L.push(f++)}_.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let R=_[L][S],F=_[L+1][S],G=_[L+1][S+1],D=_[L][S+1];(e>0||L!==0)&&(h.push(R,F,D),M+=3),(t>0||L!==r-1)&&(h.push(F,G,D),M+=3)}c.addGroup(m,M,0),m+=M}function E(w){let T=f,M=new me,g=new P,S=0,L=w===!0?e:t,R=w===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,x*R,0),d.push(0,R,0),p.push(.5,.5),f++;let F=f;for(let G=0;G<=s;G++){let z=G/s*l+a,$=Math.cos(z),J=Math.sin(z);g.x=L*J,g.y=x*R,g.z=L*$,u.push(g.x,g.y,g.z),d.push(0,R,0),M.x=$*.5+.5,M.y=J*.5*R+.5,p.push(M.x,M.y),f++}for(let G=0;G<s;G++){let D=T+G,z=F+G;w===!0?h.push(z,z+1,D):h.push(z+1,z,D),S+=3}c.addGroup(m,S,w===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yo=class n extends Ms{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cl=class n extends gn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let E=new P,w=new P,T=new P;for(let M=0;M<t.length;M+=3)p(t[M+0],E),p(t[M+1],w),p(t[M+2],T),l(E,w,T,y)}function l(y,E,w,T){let M=T+1,g=[];for(let S=0;S<=M;S++){g[S]=[];let L=y.clone().lerp(w,S/M),R=E.clone().lerp(w,S/M),F=M-S;for(let G=0;G<=F;G++)G===0&&S===M?g[S][G]=L:g[S][G]=L.clone().lerp(R,G/F)}for(let S=0;S<M;S++)for(let L=0;L<2*(M-S)-1;L++){let R=Math.floor(L/2);L%2===0?(d(g[S][R+1]),d(g[S+1][R]),d(g[S][R])):(d(g[S][R+1]),d(g[S+1][R+1]),d(g[S+1][R]))}}function c(y){let E=new P;for(let w=0;w<r.length;w+=3)E.x=r[w+0],E.y=r[w+1],E.z=r[w+2],E.normalize().multiplyScalar(y),r[w+0]=E.x,r[w+1]=E.y,r[w+2]=E.z}function h(){let y=new P;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let w=x(y)/2/Math.PI+.5,T=m(y)/Math.PI+.5;o.push(w,1-T)}f(),u()}function u(){for(let y=0;y<o.length;y+=6){let E=o[y+0],w=o[y+2],T=o[y+4],M=Math.max(E,w,T),g=Math.min(E,w,T);M>.9&&g<.1&&(E<.2&&(o[y+0]+=1),w<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,E){let w=y*3;E.x=e[w+0],E.y=e[w+1],E.z=e[w+2]}function f(){let y=new P,E=new P,w=new P,T=new P,M=new me,g=new me,S=new me;for(let L=0,R=0;L<r.length;L+=9,R+=6){y.set(r[L+0],r[L+1],r[L+2]),E.set(r[L+3],r[L+4],r[L+5]),w.set(r[L+6],r[L+7],r[L+8]),M.set(o[R+0],o[R+1]),g.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),T.copy(y).add(E).add(w).divideScalar(3);let F=x(T);_(M,R+0,y,F),_(g,R+2,E,F),_(S,R+4,w,F)}}function _(y,E,w,T){T<0&&y.x===1&&(o[E]=y.x-1),w.x===0&&w.z===0&&(o[E]=T/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new me:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new P,s=[],r=[],o=[],a=new P,l=new wt;for(let p=0;p<=e;p++){let f=p/e;s[p]=this.getTangentAt(f,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(rt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,f))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(rt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],p*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Zo=class extends ei{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pl=class extends Zo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Pu(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Ef=new P,Af=new P,Zh=new Pu,Jh=new Pu,Kh=new Pu,ns=class extends ei{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Af.subVectors(s[0],s[1]).add(s[0]),c=Af);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ef.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ef),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),f<1e-4&&(f=_),x<1e-4&&(x=_),Zh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,f,_,x),Jh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,f,_,x),Kh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,f,_,x)}else this.curveType==="catmullrom"&&(Zh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Jh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Kh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Zh.calc(l),Jh.calc(l),Kh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rf(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function lg(n,e){let t=1-n;return t*t*e}function cg(n,e){return 2*(1-n)*n*e}function hg(n,e){return n*n*e}function Do(n,e,t,i){return lg(n,e)+cg(n,t)+hg(n,i)}function ug(n,e){let t=1-n;return t*t*t*e}function dg(n,e){let t=1-n;return 3*t*t*n*e}function fg(n,e){return 3*(1-n)*n*n*e}function pg(n,e){return n*n*n*e}function No(n,e,t,i,s){return ug(n,e)+dg(n,t)+fg(n,i)+pg(n,s)}var Il=class extends ei{constructor(e=new me,t=new me,i=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ll=class extends ei{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y),No(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dl=class extends ei{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},er=class extends ei{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nl=class extends ei{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Do(e,s.x,r.x,o.x),Do(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tr=class extends ei{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Do(e,s.x,r.x,o.x),Do(e,s.y,r.y,o.y),Do(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ul=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Rf(a,l.x,c.x,h.x,u.x),Rf(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},iu=Object.freeze({__proto__:null,ArcCurve:Pl,CatmullRomCurve3:ns,CubicBezierCurve:Il,CubicBezierCurve3:Ll,EllipseCurve:Zo,LineCurve:Dl,LineCurve3:er,QuadraticBezierCurve:Nl,QuadraticBezierCurve3:tr,SplineCurve:Ul}),Jo=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new iu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new iu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}};var Ko=class n extends Cl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var di=class n extends gn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,p=[],f=[],_=[],x=[];for(let m=0;m<h;m++){let y=m*d-o;for(let E=0;E<c;E++){let w=E*u-r;f.push(w,-y,0),_.push(0,0,1),x.push(E/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let E=y+c*m,w=y+c*(m+1),T=y+1+c*(m+1),M=y+1+c*m;p.push(E,w,M),p.push(w,T,M)}this.setIndex(p),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(_,3)),this.setAttribute("uv",new xt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var jo=class n extends gn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,d=new P,p=[],f=[],_=[],x=[];for(let m=0;m<=i;m++){let y=[],E=m/i,w=o+E*a,T=e*Math.cos(w),M=Math.sqrt(e*e-T*T),g=0;m===0&&o===0?g=.5/t:m===i&&l===Math.PI&&(g=-.5/t);for(let S=0;S<=t;S++){let L=S/t,R=s+L*r;u.x=-M*Math.cos(R),u.y=T,u.z=M*Math.sin(R),f.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),x.push(L+g,1-E),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){let E=h[m][y+1],w=h[m][y],T=h[m+1][y],M=h[m+1][y+1];(m!==0||o>0)&&p.push(E,w,M),(m!==i-1||l<Math.PI)&&p.push(w,T,M)}this.setIndex(p),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(_,3)),this.setAttribute("uv",new xt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wn=class n extends gn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new P,p=new P,f=new P;for(let _=0;_<=i;_++){let x=o+_/i*a;for(let m=0;m<=s;m++){let y=m/s*r;p.x=(e+t*Math.cos(x))*Math.cos(y),p.y=(e+t*Math.cos(x))*Math.sin(y),p.z=t*Math.sin(x),c.push(p.x,p.y,p.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(m/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let x=1;x<=s;x++){let m=(s+1)*_+x-1,y=(s+1)*(_-1)+x-1,E=(s+1)*(_-1)+x,w=(s+1)*_+x;l.push(m,y,w),l.push(y,E,w)}this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ss=class n extends gn{constructor(e=new tr(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new me,h=new P,u=[],d=[],p=[],f=[];_(),this.setIndex(f),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(p,2));function _(){for(let E=0;E<t;E++)x(E);x(r===!1?t:0),y(),m()}function x(E){h=e.getPointAt(E/t,h);let w=o.normals[E],T=o.binormals[E];for(let M=0;M<=s;M++){let g=M/s*Math.PI*2,S=Math.sin(g),L=-Math.cos(g);l.x=L*w.x+S*T.x,l.y=L*w.y+S*T.y,l.z=L*w.z+S*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let E=1;E<=t;E++)for(let w=1;w<=s;w++){let T=(s+1)*(E-1)+(w-1),M=(s+1)*E+(w-1),g=(s+1)*E+w,S=(s+1)*(E-1)+w;f.push(T,M,S),f.push(M,g,S)}}function y(){for(let E=0;E<=t;E++)for(let w=0;w<=s;w++)c.x=E/t,c.y=w/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new iu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Cf(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Cf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Cn(n){let e={};for(let t=0;t<n.length;t++){let i=ur(n[t]);for(let s in i)e[s]=i[s]}return e}function Cf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function mg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Iu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var os={clone:ur,merge:Cn},gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gg,this.fragmentShader=xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=mg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ze().setHex(s.value);break;case"v2":this.uniforms[i].value=new me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Zr=class extends xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_n=class extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Qo=class extends es{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Zl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ol=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fl=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ur(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function hl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ws=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kl=class extends ws{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eu,endingEnd:eu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case tu:r=e,a=2*t-i;break;case nu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case tu:o=e,l=2*i-t;break;case nu:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-t)/(s-t),_=f*f,x=_*f,m=-d*x+2*d*_-d*f,y=(1+d)*x+(-1.5-2*d)*_+(-.5+d)*f+1,E=(-1-p)*x+(1.5+p)*_+.5*f,w=p*x-p*_;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+y*o[c+T]+E*o[l+T]+w*o[u+T];return r}},Bl=class extends ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},zl=class extends ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gl=class extends ws{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(i-t)/(s-t),_=1-f;for(let x=0;x!==a;++x)r[x]=o[c+x]*_+o[l+x]*f;return r}let d=a*2,p=e-1;for(let f=0;f!==a;++f){let _=o[c+f],x=o[l+f],m=p*d+f*2,y=u[m],E=u[m+1],w=e*d+f*2,T=h[w],M=h[w+1],g=yg(i,t,y,T,s);r[f]=wp(g,_,E,M,x)}return r}};function wp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function _g(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function yg(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=wp(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=_g(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ti=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ur(t,this.TimeBufferType),this.values=Ur(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ur(e.times,Array),values:Ur(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),hl(e.settings)&&(i.settings={inTangents:Ur(e.settings.inTangents,Array),outTangents:Ur(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Uo:t=this.InterpolantFactoryMethodDiscrete;break;case wl:t=this.InterpolantFactoryMethodLinear;break;case pl:t=this.InterpolantFactoryMethodSmooth;break;case Qh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return pl;case this.InterpolantFactoryMethodBezier:return Qh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;hl(this.settings)&&(Pf(this.settings.inTangents,e),Pf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;hl(this.settings)&&(If(this.settings.inTangents,e),If(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){$e("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&E0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,p=u+i;for(let f=0;f!==i;++f){let _=t[u+f];if(_!==t[d+f]||_!==t[p+f]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,hl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function If(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=wl;var Ts=class extends ti{constructor(e,t,i){super(e,t,i)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Uo;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends ti{constructor(e,t,i,s){super(e,t,i,s)}};Hl.prototype.ValueTypeName="color";var Vl=class extends ti{constructor(e,t,i,s){super(e,t,i,s)}};Vl.prototype.ValueTypeName="number";var Wl=class extends ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Qn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ea=class extends ti{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends ti{constructor(e,t,i){super(e,t,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Uo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends ti{constructor(e,t,i,s){super(e,t,i,s)}};Xl.prototype.ValueTypeName="vector";var $l=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tp=new $l,ql=class{constructor(e){this.manager=e!==void 0?e:Tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=class extends mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ir=class extends nr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},jh=new wt,Lf=new P,Df=new P,Jr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lf),Df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Df),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){jh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(jh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Gr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(jh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ul=new P,dl=new Qn,Ci=new P,ta=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ul,dl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,dl,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ul,dl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,dl,Ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ys=new P,Nf=new me,Uf=new me,an=class extends ta{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,Nf,Uf),t.subVectors(Uf,Nf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Io*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},su=class extends Jr{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=js*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},na=class extends nr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new su}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ru=class extends Jr{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},Ni=class extends nr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ru}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},sr=class extends ta{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ou=class extends Jr{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rr=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new ou}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Or=-90,Fr=1,Kr=class extends mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Or,Fr,e,t);s.layers=this.layers,this.add(s);let r=new an(Or,Fr,e,t);r.layers=this.layers,this.add(r);let o=new an(Or,Fr,e,t);o.layers=this.layers,this.add(o);let a=new an(Or,Fr,e,t);a.layers=this.layers,this.add(a);let l=new an(Or,Fr,e,t);l.layers=this.layers,this.add(l);let c=new an(Or,Fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Yl=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ia=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=vg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function vg(){this._document.hidden===!1&&this.reset()}var Lu="\\[\\]\\.:\\/",bg=new RegExp("["+Lu+"]","g"),Du="[^"+Lu+"]",Mg="[^"+Lu.replace("\\.","")+"]",Sg=/((?:WC+[\/:])*)/.source.replace("WC",Du),wg=/(WCOD+)?/.source.replace("WCOD",Mg),Tg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Du),Eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Du),Ag=new RegExp("^"+Sg+wg+Tg+Eg+"$"),Rg=["material","materials","bones","map"],fl=["__proto__","constructor","prototype"],au=class{constructor(e,t,i){let s=i||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bg,"")}static parseTrackName(e){let t=Ag.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Rg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(fl.includes(i)||fl.includes(t.objectIndex)||fl.includes(s)||fl.includes(r)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=au;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PM=new Float32Array(1);var Of=new wt,sa=class{constructor(e,t,i=0,s=1/0){this.ray=new Qs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Of.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Of),this}intersectObject(e,t=!0,i=[]){return lu(e,this,i,t),i.sort(Ff),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)lu(e[s],this,i,t);return i.sort(Ff),i}};function Ff(n,e){return n.distance-e.distance}function lu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)lu(r[o],e,t,!0)}}var jr=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=rt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(rt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var cu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var ra=class extends bi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Nu(n,e,t,i){let s=Cg(i);switch(t){case bu:return n*e;case ec:return n*e/s.components*s.byteLength;case tc:return n*e/s.components*s.byteLength;case Is:return n*e*2/s.components*s.byteLength;case nc:return n*e*2/s.components*s.byteLength;case Mu:return n*e*3/s.components*s.byteLength;case Si:return n*e*4/s.components*s.byteLength;case ic:return n*e*4/s.components*s.byteLength;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xa:case _a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rc:case ac:return Math.max(n,16)*Math.max(e,8)/4;case sc:case oc:return Math.max(n,8)*Math.max(e,8)/2;case lc:case cc:case uc:case dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hc:case ya:case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case gc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _c:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case yc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case bc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Rc:case Cc:case Pc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ic:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case va:case Dc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cg(n){switch(n){case Xn:case xu:return{byteLength:1,components:1};case to:case _u:case ln:return{byteLength:2,components:1};case jl:case Ql:return{byteLength:2,components:4};case Mi:case Kl:case kn:return{byteLength:4,components:1};case yu:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function qp(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Og(n){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let f=1;f<d.length;f++){let _=d[p],x=d[f];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++p,d[p]=x)}d.length=p+1;for(let f=0,_=d.length;f<_;f++){let x=d[f];n.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kg=`#ifdef USE_ALPHAHASH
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
#endif`,Bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vg=`#ifdef USE_AOMAP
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
#endif`,Wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xg=`#ifdef USE_BATCHING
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
#endif`,$g=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jg=`#ifdef USE_IRIDESCENCE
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
#endif`,Kg=`#ifdef USE_BUMPMAP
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
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ox=`#define PI 3.141592653589793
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
} // validated`,ax=`vec3 transformedNormal = objectNormal;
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
#endif`,lx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sx=`#ifdef USE_GRADIENTMAP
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
}`,wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ax=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rx=`#ifdef USE_ANISOTROPY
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
#endif`,Cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ix=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dx=`PhysicalMaterial material;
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
#endif`,Nx=`uniform sampler2D dfgLUT;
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
}`,Ux=`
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
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$x=`#if defined( USE_POINTS_UV )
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
#endif`,qx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jx=`#ifdef USE_MORPHTARGETS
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
#endif`,Qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r_=`#ifdef USE_NORMALMAP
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
#endif`,o_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,__=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b_=`float getShadowMask() {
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
}`,M_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S_=`#ifdef USE_SKINNING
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
#endif`,w_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T_=`#ifdef USE_SKINNING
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
#endif`,E_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P_=`#ifdef USE_TRANSMISSION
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
#endif`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F_=`uniform sampler2D t2D;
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B_=`uniform float backgroundBlurriness;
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`#include <common>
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
}`,V_=`#if DEPTH_PACKING == 3200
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
}`,W_=`#define DISTANCE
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
}`,X_=`#define DISTANCE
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`uniform float scale;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,J_=`#include <common>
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
}`,K_=`uniform vec3 diffuse;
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
}`,j_=`#define LAMBERT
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
}`,Q_=`#define LAMBERT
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
}`,ey=`#define MATCAP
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
}`,ty=`#define MATCAP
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
}`,ny=`#define NORMAL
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
}`,iy=`#define NORMAL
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
}`,sy=`#define PHONG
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
}`,ry=`#define PHONG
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
}`,oy=`#define STANDARD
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
}`,ay=`#define STANDARD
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
}`,ly=`#define TOON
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
}`,cy=`#define TOON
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
}`,hy=`uniform float size;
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
}`,uy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,fy=`uniform vec3 color;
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
}`,py=`uniform float rotation;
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
}`,my=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Fg,alphahash_pars_fragment:kg,alphamap_fragment:Bg,alphamap_pars_fragment:zg,alphatest_fragment:Gg,alphatest_pars_fragment:Hg,aomap_fragment:Vg,aomap_pars_fragment:Wg,batching_pars_vertex:Xg,batching_vertex:$g,begin_vertex:qg,beginnormal_vertex:Yg,bsdfs:Zg,iridescence_fragment:Jg,bumpmap_pars_fragment:Kg,clipping_planes_fragment:jg,clipping_planes_pars_fragment:Qg,clipping_planes_pars_vertex:ex,clipping_planes_vertex:tx,color_fragment:nx,color_pars_fragment:ix,color_pars_vertex:sx,color_vertex:rx,common:ox,defaultnormal_vertex:ax,displacementmap_pars_vertex:lx,displacementmap_vertex:cx,emissivemap_fragment:hx,emissivemap_pars_fragment:ux,colorspace_fragment:dx,colorspace_pars_fragment:fx,envmap_fragment:px,envmap_common_pars_fragment:mx,envmap_pars_fragment:gx,envmap_pars_vertex:xx,envmap_physical_pars_fragment:Rx,envmap_vertex:_x,fog_vertex:yx,fog_pars_vertex:vx,fog_fragment:bx,fog_pars_fragment:Mx,gradientmap_pars_fragment:Sx,lightmap_pars_fragment:wx,lights_lambert_fragment:Tx,lights_lambert_pars_fragment:Ex,lights_pars_begin:Ax,lights_toon_fragment:Cx,lights_toon_pars_fragment:Px,lights_phong_fragment:Ix,lights_phong_pars_fragment:Lx,lights_physical_fragment:Dx,lights_physical_pars_fragment:Nx,lights_fragment_begin:Ux,lights_fragment_maps:Ox,lights_fragment_end:Fx,lightprobes_pars_fragment:kx,logdepthbuf_fragment:Bx,logdepthbuf_pars_fragment:zx,logdepthbuf_pars_vertex:Gx,logdepthbuf_vertex:Hx,map_fragment:Vx,map_pars_fragment:Wx,map_particle_fragment:Xx,map_particle_pars_fragment:$x,metalnessmap_fragment:qx,metalnessmap_pars_fragment:Yx,morphinstance_vertex:Zx,morphcolor_vertex:Jx,morphnormal_vertex:Kx,morphtarget_pars_vertex:jx,morphtarget_vertex:Qx,normal_fragment_begin:e_,normal_fragment_maps:t_,normal_pars_fragment:n_,normal_pars_vertex:i_,normal_vertex:s_,normalmap_pars_fragment:r_,clearcoat_normal_fragment_begin:o_,clearcoat_normal_fragment_maps:a_,clearcoat_pars_fragment:l_,iridescence_pars_fragment:c_,opaque_fragment:h_,packing:u_,premultiplied_alpha_fragment:d_,project_vertex:f_,dithering_fragment:p_,dithering_pars_fragment:m_,roughnessmap_fragment:g_,roughnessmap_pars_fragment:x_,shadowmap_pars_fragment:__,shadowmap_pars_vertex:y_,shadowmap_vertex:v_,shadowmask_pars_fragment:b_,skinbase_vertex:M_,skinning_pars_vertex:S_,skinning_vertex:w_,skinnormal_vertex:T_,specularmap_fragment:E_,specularmap_pars_fragment:A_,tonemapping_fragment:R_,tonemapping_pars_fragment:C_,transmission_fragment:P_,transmission_pars_fragment:I_,uv_pars_fragment:L_,uv_pars_vertex:D_,uv_vertex:N_,worldpos_vertex:U_,background_vert:O_,background_frag:F_,backgroundCube_vert:k_,backgroundCube_frag:B_,cube_vert:z_,cube_frag:G_,depth_vert:H_,depth_frag:V_,distance_vert:W_,distance_frag:X_,equirect_vert:$_,equirect_frag:q_,linedashed_vert:Y_,linedashed_frag:Z_,meshbasic_vert:J_,meshbasic_frag:K_,meshlambert_vert:j_,meshlambert_frag:Q_,meshmatcap_vert:ey,meshmatcap_frag:ty,meshnormal_vert:ny,meshnormal_frag:iy,meshphong_vert:sy,meshphong_frag:ry,meshphysical_vert:oy,meshphysical_frag:ay,meshtoon_vert:ly,meshtoon_frag:cy,points_vert:hy,points_frag:uy,shadow_vert:dy,shadow_frag:fy,sprite_vert:py,sprite_frag:my},Ta=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Vo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:is});r.uniforms.tEquirect.value=t;let o=new Ke(s,r),a=t.minFilter;return t.minFilter===cr&&(t.minFilter=Un),new Kr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Fc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Kr(1,10,null),this._boxMesh=new Ke(new Rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ss||e.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ap(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ep(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ap(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ep(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kc(n,e,t){return new Ta(n,{minFilter:cr,generateMipmaps:e,type:ln,colorSpace:Oo,depthBuffer:t})}function ro(n,e,t){return new xn({name:n,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:yn,blending:is,depthTest:!1,depthWrite:!1})}function Ep(n){return ro(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ap(n){return ro(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gy=256,Rp=256,xy=512,Fu=class{constructor(e){this._cubeMapGenerator=new Fc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ma(6/r),16),gy),a=Math.min(2*o,Rp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=kc(o,!1,!1),i.texture.minFilter=Un);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_y());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ss||e.mapping===Ps?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ma(s),Rp),xy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function _y(){return ro("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ki={basic:{uniforms:Cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Cn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Cn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new ze(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Cn([Ae.points,Ae.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Cn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Cn([Ae.common,Ae.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Cn([Ae.sprite,Ae.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Cn([Ae.common,Ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Cn([Ae.lights,Ae.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};ki.physical={uniforms:Cn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Uc={r:0,b:0,g:0},yy=new wt,Yp=new Je;Yp.set(-1,0,0,0,1,0,0,0,1);function vy(n,e,t,i,s,r){let o=new ze(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,f=null;function _(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let g=M.mapping;(g===ss||g===Ps||g===fa||g===pa)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=x(T):M=e.get(M)}return M}function x(T){let M=T.background,g=p.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(T,g));let S=T.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==S){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;f===null&&(f=new Fu(n)),g.renderTarget=f.fromTexture(M,S,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function m(T){let M=!1,g=_(T);g===null?E(o,a):g&&g.isColor&&(E(g,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(T,M){let g=_(M);g&&g.isCubeTexture?(c===void 0&&(c=new Ke(new Rn(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:ur(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yy.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yp),c.material.toneMapped=ut.getTransfer(g.colorSpace)!==bt,(h!==g||u!==g.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ke(new di(2,2),new xn({name:"BackgroundMaterial",uniforms:ur(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ut.getTransfer(g.colorSpace)!==bt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,M){T.getRGB(Uc,Iu(n)),t.buffers.color.setClear(Uc.r,Uc.g,Uc.b,M,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),a=M,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,E(o,a)},render:m,addToRenderList:y,dispose:w}}function by(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(F,G,D,z,$){let J=!1,V=u(F,z,D,G);r!==V&&(r=V,c(r.object)),J=p(F,z,D,$),J&&f(F,z,D,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,w(F,G,D,z),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function u(F,G,D,z){let $=z.wireframe===!0,J=i[G.id];J===void 0&&(J={},i[G.id]=J);let V=F.isInstancedMesh===!0?F.id:0,ee=J[V];ee===void 0&&(ee={},J[V]=ee);let Z=ee[D.id];Z===void 0&&(Z={},ee[D.id]=Z);let te=Z[$];return te===void 0&&(te=d(l()),Z[$]=te),te}function d(F){let G=[],D=[],z=[];for(let $=0;$<t;$++)G[$]=0,D[$]=0,z[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:D,attributeDivisors:z,object:F,attributes:{},index:null}}function p(F,G,D,z){let $=r.attributes,J=G.attributes,V=0,ee=D.getAttributes();for(let Z in ee)if(ee[Z].location>=0){let Te=$[Z],Re=J[Z];if(Re===void 0&&(Z==="instanceMatrix"&&F.instanceMatrix&&(Re=F.instanceMatrix),Z==="instanceColor"&&F.instanceColor&&(Re=F.instanceColor)),Te===void 0||Te.attribute!==Re||Re&&Te.data!==Re.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function f(F,G,D,z){let $={},J=G.attributes,V=0,ee=D.getAttributes();for(let Z in ee)if(ee[Z].location>=0){let Te=J[Z];Te===void 0&&(Z==="instanceMatrix"&&F.instanceMatrix&&(Te=F.instanceMatrix),Z==="instanceColor"&&F.instanceColor&&(Te=F.instanceColor));let Re={};Re.attribute=Te,Te&&Te.data&&(Re.data=Te.data),$[Z]=Re,V++}r.attributes=$,r.attributesNum=V,r.index=z}function _(){let F=r.newAttributes;for(let G=0,D=F.length;G<D;G++)F[G]=0}function x(F){m(F,0)}function m(F,G){let D=r.newAttributes,z=r.enabledAttributes,$=r.attributeDivisors;D[F]=1,z[F]===0&&(n.enableVertexAttribArray(F),z[F]=1),$[F]!==G&&(n.vertexAttribDivisor(F,G),$[F]=G)}function y(){let F=r.newAttributes,G=r.enabledAttributes;for(let D=0,z=G.length;D<z;D++)G[D]!==F[D]&&(n.disableVertexAttribArray(D),G[D]=0)}function E(F,G,D,z,$,J,V){V===!0?n.vertexAttribIPointer(F,G,D,$,J):n.vertexAttribPointer(F,G,D,z,$,J)}function w(F,G,D,z){_();let $=z.attributes,J=D.getAttributes(),V=G.defaultAttributeValues;for(let ee in J){let Z=J[ee];if(Z.location>=0){let te=$[ee];if(te===void 0&&(ee==="instanceMatrix"&&F.instanceMatrix&&(te=F.instanceMatrix),ee==="instanceColor"&&F.instanceColor&&(te=F.instanceColor)),te!==void 0){let Te=te.normalized,Re=te.itemSize,et=e.get(te);if(et===void 0)continue;let N=et.buffer,q=et.type,de=et.bytesPerElement,ve=q===n.INT||q===n.UNSIGNED_INT||te.gpuType===Kl;if(te.isInterleavedBufferAttribute){let ue=te.data,Le=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,Et=te.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Oe=0;Oe<Z.locationSize;Oe++)m(Z.location+Oe,ue.meshPerAttribute);F.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Oe=0;Oe<Z.locationSize;Oe++)x(Z.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,N);for(let Oe=0;Oe<Z.locationSize;Oe++)E(Z.location+Oe,Re/Z.locationSize,q,Te,Le*de,(Et+Re/Z.locationSize*Oe)*de,ve)}else{if(te.isInstancedBufferAttribute){for(let ue=0;ue<Z.locationSize;ue++)m(Z.location+ue,te.meshPerAttribute);F.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ue=0;ue<Z.locationSize;ue++)x(Z.location+ue);n.bindBuffer(n.ARRAY_BUFFER,N);for(let ue=0;ue<Z.locationSize;ue++)E(Z.location+ue,Re/Z.locationSize,q,Te,Re*de,Re/Z.locationSize*ue*de,ve)}}else if(V!==void 0){let Te=V[ee];if(Te!==void 0)switch(Te.length){case 2:n.vertexAttrib2fv(Z.location,Te);break;case 3:n.vertexAttrib3fv(Z.location,Te);break;case 4:n.vertexAttrib4fv(Z.location,Te);break;default:n.vertexAttrib1fv(Z.location,Te)}}}}y()}function T(){L();for(let F in i){let G=i[F];for(let D in G){let z=G[D];for(let $ in z){let J=z[$];for(let V in J)h(J[V].object),delete J[V];delete z[$]}}delete i[F]}}function M(F){if(i[F.id]===void 0)return;let G=i[F.id];for(let D in G){let z=G[D];for(let $ in z){let J=z[$];for(let V in J)h(J[V].object),delete J[V];delete z[$]}}delete i[F.id]}function g(F){for(let G in i){let D=i[G];for(let z in D){let $=D[z];if($[F.id]===void 0)continue;let J=$[F.id];for(let V in J)h(J[V].object),delete J[V];delete $[F.id]}}}function S(F){for(let G in i){let D=i[G],z=F.isInstancedMesh===!0?F.id:0,$=D[z];if($!==void 0){for(let J in $){let V=$[J];for(let ee in V)h(V[ee].object),delete V[ee];delete $[J]}delete D[z],Object.keys(D).length===0&&delete i[G]}}}function L(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:x,disableUnusedAttributes:y}}function My(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Sy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Si&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let S=g===ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Xn&&g!==kn&&!S&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:w,maxSamples:T,samples:M}}function wy(n){let e=this,t=null,i=0,s=!1,r=!1,o=new jn,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,_=u.clipIntersection,x=u.clipShadows,m=n.get(u);if(!s||f===null||f.length===0||r&&!x)r?h(null):c();else{let y=r?0:i,E=y*4,w=m.clippingState||null;l.value=w,w=h(f,d,E,p);for(let T=0;T!==E;++T)w[T]=t[T];m.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,f){let _=u!==null?u.length:0,x=null;if(_!==0){if(x=l.value,f!==!0||x===null){let m=p+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(x===null||x.length<m)&&(x=new Float32Array(m));for(let E=0,w=p;E!==_;++E,w+=4)o.copy(u[E]).applyMatrix4(y,a),o.normal.toArray(x,w),x[w+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}var Cp=256,Ty=3,Ey=20,Zp=256,Jp=16,Ay=3,Ry=new P,Cy=new ze,so=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Ry}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Cy));let x=new Kr(i,s,h);return x.position.copy(a),x.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cp,Ma(e))}_fromTexture(e,t){e.mapping===ss||e.mapping===Ps?this._setSize(e.image.length===0?Cp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=kc(e,!1,!1),i=Math.log2(e)-Ty;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Py(),this._integrationMaterial=Iy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Jp);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Ay)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Zp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ly());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Py(){return ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zp}u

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
	`)}function Iy(){return ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jp}},`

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
	`)}function Ly(){return ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ey}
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
	`)}function Dy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===fa||p===pa)if(e.has(d)){let f=e.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let _=new Ta(f.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===fa||p===pa,_=p===ss||p===Ps;if(f||_){let x=t.get(d),m=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new so(n)),x=f?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),x.texture;if(x!==void 0)return x.texture;{let y=d.image;return f&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new so(n)),x=f?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function a(d,p){return p===fa?d.mapping=ss:p===pa&&(d.mapping=Ps),d}function l(d){let p=0,f=6;for(let _=0;_<f;_++)d[_]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Ny(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ii("WebGLRenderer: "+i+" extension not supported."),s}}}function Uy(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let _=r.get(f);_&&(e.remove(_),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(f){let _=f.attributes;for(let x in _)e.update(_[x],n.ARRAY_BUFFER)}function u(f){let _=f.index,x=f.attributes.position,m=0;if(x===void 0)return;let y=_!==null?_.count:x.count-1,E=x.count>=65535?qr:$r,w=new E(Math.ceil(y/3)*6,1),T=w.array;if(_!==null){let g=_.array;m=_.version;for(let S=0,L=0;S<y;S+=3){let R=g[S+0],F=g[S+1],G=g[S+2];T[L++]=R,T[L++]=F,T[L++]=F,T[L++]=G,T[L++]=G,T[L++]=R}}else{m=x.version;for(let g=0,S=0;g<y;g+=3){let L=g+0,R=g+1,F=g+2;T[S++]=L,T[S++]=R,T[S++]=R,T[S++]=F,T[S++]=F,T[S++]=L}}w.version=m;let M=r.get(f);M&&e.remove(M),r.set(f,w)}function d(f){let _=r.get(f);if(_){let x=f.index;x!==null&&_.version<x.version&&u(f)}else u(f);return r.get(f)}function p(){for(let f in s){let _=s[f].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function Oy(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),t.update(d,i,1)}function c(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*o,p),t.update(d,i,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let _=0;for(let x=0;x<p;x++)_+=d[x];t.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Fy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ky(n,e,t){let i=new WeakMap,s=new Ut;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let L=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],E=0;p===!0&&(E=1),f===!0&&(E=2),_===!0&&(E=3);let w=a.attributes.position.count*E,T=1;w>e.maxTextureSize&&(T=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let M=new Float32Array(w*T*4*u),g=new Bo(M,w,T,u);g.type=kn,g.needsUpdate=!0;let S=E*4;for(let R=0;R<u;R++){let F=x[R],G=m[R],D=y[R],z=w*T*4*R;for(let $=0;$<F.count;$++){let J=$*S;p===!0&&(s.fromBufferAttribute(F,$),M[z+J+0]=s.x,M[z+J+1]=s.y,M[z+J+2]=s.z,M[z+J+3]=0),f===!0&&(s.fromBufferAttribute(G,$),M[z+J+4]=s.x,M[z+J+5]=s.y,M[z+J+6]=s.z,M[z+J+7]=0),_===!0&&(s.fromBufferAttribute(D,$),M[z+J+8]=s.x,M[z+J+9]=s.y,M[z+J+10]=s.z,M[z+J+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new me(w,T)},i.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let f=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function By(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var zy={[aa]:"LINEAR_TONE_MAPPING",[la]:"REINHARD_TONE_MAPPING",[ca]:"CINEON_TONE_MAPPING",[lr]:"ACES_FILMIC_TONE_MAPPING",[ua]:"AGX_TONE_MAPPING",[da]:"NEUTRAL_TONE_MAPPING",[ha]:"CUSTOM_TONE_MAPPING"};function Gy(n,e,t,i,s,r){let o=new Qt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new gn;h.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xt([0,2,0,0,2,0],2));let u=new Zr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ke(h,u),p=new sr(-1,1,1,-1,0,1),f=null,_=null,x=!1,m,y=null,E=[],w=!1,T=performance.now();this.setSize=function(M,g){o.setSize(M,g),a!==null&&a.setSize(M,g),l!==null&&l.setSize(M,g);for(let S=0;S<E.length;S++){let L=E[S];L.setSize&&L.setSize(M,g)}},this.setEffects=function(M){E=M,w=E.length>0&&E[0].isRenderPass===!0;let g=o.width,S=o.height;E.length>0&&a===null&&(a=new Qt(g,S,{type:ln,depthBuffer:!1,stencilBuffer:!1}),l=new Qt(g,S,{type:ln,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&E.some(R=>R.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new ts(g,S),r===!0&&(c.format=Oi,c.type=hr)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let R=0;R<E.length;R++){let F=E[R];F.setSize&&F.setSize(g,S),L&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(M,g){if(x||M.toneMapping===Ui&&E.length===0)return!1;if(y=g,g!==null){let S=g.width,L=g.height;(o.width!==S||o.height!==L)&&this.setSize(S,L)}return w===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Ui,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=m,x=!0;let g=performance.now(),S=(g-T)/1e3;T=g;let L=o,R=a;for(let F=0;F<E.length;F++){let G=E[F];G.enabled!==!1&&(G.render(M,R,L,S),G.needsSwap!==!1&&(L=R,R=R===a?l:a))}if(f!==M.outputColorSpace||_!==M.toneMapping){f=M.outputColorSpace,_=M.toneMapping,u.defines={},ut.getTransfer(f)===bt&&(u.defines.SRGB_TRANSFER="");let F=zy[_];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(y),M.render(d,p),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Kp=new On,jp=new ts(1,1),Qp=new Xo(1),em=new Bo,tm=new Al,nm=new Vo,Pp=[],Ip=[],Lp=new Float32Array(16),Dp=new Float32Array(9),Np=new Float32Array(4);function oo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Pp[s];if(r===void 0&&(r=new Float32Array(s),Pp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function hn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zc(n,e){let t=Ip[e];t===void 0&&(t=new Int32Array(e),Ip[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Hy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),hn(t,e)}}function Wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),hn(t,e)}}function Xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),hn(t,e)}}function $y(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;Np.set(i),n.uniformMatrix2fv(this.addr,!1,Np),hn(t,i)}}function qy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;Dp.set(i),n.uniformMatrix3fv(this.addr,!1,Dp),hn(t,i)}}function Yy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;Lp.set(i),n.uniformMatrix4fv(this.addr,!1,Lp),hn(t,i)}}function Zy(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),hn(t,e)}}function Ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),hn(t,e)}}function jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),hn(t,e)}}function Qy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ev(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),hn(t,e)}}function tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),hn(t,e)}}function nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),hn(t,e)}}function Gc(n){return n.version===0&&(n.compareFunction=Tu,n.needsUpdate=!0),n}function iv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Gc(jp):r=Kp,t.setTexture2D(e||r,s)}function sv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||tm,s)}function rv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Gc(Qp):r=nm,t.setTextureCube(e||r,s)}function ov(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||em,s)}function av(n){switch(n){case 5126:return Hy;case 35664:return Vy;case 35665:return Wy;case 35666:return Xy;case 35674:return $y;case 35675:return qy;case 35676:return Yy;case 5124:case 35670:return Zy;case 35667:case 35671:return Jy;case 35668:case 35672:return Ky;case 35669:case 35673:return jy;case 5125:return Qy;case 36294:return ev;case 36295:return tv;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return iv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return ov}}function lv(n,e){n.uniform1fv(this.addr,e)}function cv(n,e){let t=oo(e,this.size,2);n.uniform2fv(this.addr,t)}function hv(n,e){let t=oo(e,this.size,3);n.uniform3fv(this.addr,t)}function uv(n,e){let t=oo(e,this.size,4);n.uniform4fv(this.addr,t)}function dv(n,e){let t=oo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function fv(n,e){let t=oo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function pv(n,e){let t=oo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function mv(n,e){n.uniform1iv(this.addr,e)}function gv(n,e){n.uniform2iv(this.addr,e)}function xv(n,e){n.uniform3iv(this.addr,e)}function _v(n,e){n.uniform4iv(this.addr,e)}function yv(n,e){n.uniform1uiv(this.addr,e)}function vv(n,e){n.uniform2uiv(this.addr,e)}function bv(n,e){n.uniform3uiv(this.addr,e)}function Mv(n,e){n.uniform4uiv(this.addr,e)}function Sv(n,e,t){let i=this.cache,s=e.length,r=zc(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Gc(jp):o=Kp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function wv(n,e,t){let i=this.cache,s=e.length,r=zc(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||tm,r[o])}function Tv(n,e,t){let i=this.cache,s=e.length,r=zc(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Gc(Qp):o=nm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Ev(n,e,t){let i=this.cache,s=e.length,r=zc(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||em,r[o])}function Av(n){switch(n){case 5126:return lv;case 35664:return cv;case 35665:return hv;case 35666:return uv;case 35674:return dv;case 35675:return fv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return xv;case 35669:case 35673:return _v;case 5125:return yv;case 36294:return vv;case 36295:return bv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Ev}}var ku=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=av(t.type)}},Bu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Av(t.type)}},zu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Uu=/(\w+)(\])?(\[|\.)?/g;function Up(n,e){n.seq.push(e),n.map[e.id]=e}function Rv(n,e,t){let i=n.name,s=i.length;for(Uu.lastIndex=0;;){let r=Uu.exec(i),o=Uu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Up(t,c===void 0?new ku(a,n,e):new Bu(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new zu(a),Up(t,u)),t=u}}}var io=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Rv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Op(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Cv=37297,Pv=0;function Iv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Fp=new Je;function Lv(n){ut._getMatrix(Fp,ut.workingColorSpace,n);let e=`mat3( ${Fp.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Fo:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function kp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Iv(n.getShaderSource(e),a)}else return r}function Dv(n,e){let t=Lv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Nv={[aa]:"Linear",[la]:"Reinhard",[ca]:"Cineon",[lr]:"ACESFilmic",[ua]:"AgX",[da]:"Neutral",[ha]:"Custom"};function Uv(n,e){let t=Nv[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oc=new P;function Ov(){ut.getLuminanceCoefficients(Oc);let n=Oc.x.toFixed(4),e=Oc.y.toFixed(4),t=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function kv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Bv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function wa(n){return n!==""}function Bp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gu(n){return n.replace(zv,Gv)}function Gv(n,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gu(t)}var Hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gp(n){return n.replace(Hv,Vv)}function Vv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Wv={[oa]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function Xv(n){return Wv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $v={[Ps]:"ENVMAP_MODE_REFRACTION"};function qv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":$v[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yv={[Zl]:"ENVMAP_BLENDING_MULTIPLY",[rp]:"ENVMAP_BLENDING_MIX",[op]:"ENVMAP_BLENDING_ADD"};function Zv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Yv[n.combine]||"ENVMAP_BLENDING_NONE"}function Jv(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Xv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qv(t),u=Zv(t),d=Fv(t),p=kv(r),f=s.createProgram(),_,x,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wa).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wa).join(`
`),x.length>0&&(x+=`
`)):(_=[Hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),x=[Hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?at.tonemapping_pars_fragment:"",t.toneMapping!==Ui?Uv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Dv("linearToOutputTexel",t.outputColorSpace),Ov(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wa).join(`
`)),o=Gu(o),o=Bp(o,t),o=zp(o,t),a=Gu(a),a=Bp(a,t),a=zp(a,t),o=Gp(o),a=Gp(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",t.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=m+_+o,E=m+x+a,w=Op(s,s.VERTEX_SHADER,y),T=Op(s,s.FRAGMENT_SHADER,E);s.attachShader(f,w),s.attachShader(f,T),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function M(R){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(f)||"",G=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(T)||"",z=F.trim(),$=G.trim(),J=D.trim(),V=!0,ee=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,w,T);else{let Z=kp(s,w,"vertex"),te=kp(s,T,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+Z+`
`+te)}else z!==""?qe("WebGLProgram: Program Info Log:",z):($===""||J==="")&&(ee=!1);ee&&(R.diagnostics={runnable:V,programLog:z,vertexShader:{log:$,prefix:_},fragmentShader:{log:J,prefix:x}})}s.deleteShader(w),s.deleteShader(T),g=new io(s,f),S=Bv(s,f)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(f,Cv)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Pv++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=w,this.fragmentShader=T,this}var Kv=0,Hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Vu(e),t.set(e,i)),i}},Vu=class{constructor(e){this.id=Kv++,this.code=e,this.usedTimes=0}};function jv(n){return n===Is||n===ya||n===va}function Qv(n,e,t,i,s,r){let o=new Wr,a=new Hu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function f(g,S,L,R,F,G){let D=R.fog,z=F.geometry,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=e.get(g.envMap||$,J),ee=d[g.type],Z=i.precision;g.precision!==null&&(Z=i.getMaxPrecision(g.precision),Z!==g.precision&&qe("WebGLProgram.getParameters:",g.precision,"not supported, using",Z,"instead."));let te=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Te=te!==void 0?te.length:0,Re=0;z.morphAttributes.position!==void 0&&(Re=1),z.morphAttributes.normal!==void 0&&(Re=2),z.morphAttributes.color!==void 0&&(Re=3);let et,N,q,de;if(ee){let we=ki[ee];et=we.vertexShader,N=we.fragmentShader}else{et=g.vertexShader,N=g.fragmentShader;let we=a.getVertexShaderStage(g),it=a.getFragmentShaderStage(g);a.update(g,we,it),q=we.id,de=it.id}let ve=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),Le=F.isInstancedMesh===!0,Et=F.isBatchedMesh===!0,Oe=!!g.map,Qe=!!g.matcap,At=!!V,tt=At&&V.isPMREMTexture===!0,Lt=!!g.aoMap,Pt=!!g.lightMap,Kt=!!g.bumpMap&&g.wireframe===!1,Rt=!!g.normalMap,qt=!!g.displacementMap,Vt=!!g.emissiveMap,vn=!!g.metalnessMap,mt=!!g.roughnessMap,vt=g.anisotropy>0,k=g.clearcoat>0,bn=g.diffuseRoughness>0,Ct=g.dispersion>0,Dt=g.retroreflectivity>0,ge=g.iridescence>0,Yt=g.sheen>0,We=g.transmission>0,Ye=vt&&!!g.anisotropyMap,A=k&&!!g.clearcoatMap,b=k&&!!g.clearcoatNormalMap,H=k&&!!g.clearcoatRoughnessMap,oe=bn&&!!g.diffuseRoughnessMap,Q=ge&&!!g.iridescenceMap,xe=ge&&!!g.iridescenceThicknessMap,ye=Yt&&!!g.sheenColorMap,j=Yt&&!!g.sheenRoughnessMap,K=!!g.specularMap,_e=!!g.specularColorMap,Ie=!!g.specularIntensityMap,C=We&&!!g.transmissionMap,Y=We&&!!g.thicknessMap,ae=!!g.gradientMap,fe=!!g.alphaMap,pe=g.alphaTest>0,Se=!!g.alphaHash,Ge=!!g.extensions,re=Ui;g.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(re=n.toneMapping);let nt=tt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,De={shaderID:ee,shaderType:g.type,shaderName:g.name,vertexShader:et,fragmentShader:N,defines:g.defines,customVertexShaderID:q,customFragmentShaderID:de,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Z,batching:Et,batchingColor:Et&&F._colorsTexture!==null,instancing:Le,instancingColor:Le&&F.instanceColor!==null,instancingMorph:Le&&F.morphTexture!==null,outputColorSpace:ve===null?n.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Oe,matcap:Qe,envMap:At,envMapMode:At&&V.mapping,envMapPMREM:tt,envMapMaxLod:tt?nt.length-1:null,envMapSize:tt?nt[0].width:null,aoMap:Lt,lightMap:Pt,bumpMap:Kt,normalMap:Rt,displacementMap:qt,emissiveMap:Vt,normalMapObjectSpace:Rt&&g.normalMapType===cp,normalMapTangentSpace:Rt&&g.normalMapType===ba,packedNormalMap:Rt&&g.normalMapType===ba&&jv(g.normalMap.format),metalnessMap:vn,roughnessMap:mt,anisotropy:vt,anisotropyMap:Ye,clearcoat:k,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:H,diffuseRoughness:bn,diffuseRoughnessMap:oe,dispersion:Ct,retroreflection:Dt,iridescence:ge,iridescenceMap:Q,iridescenceThicknessMap:xe,sheen:Yt,sheenColorMap:ye,sheenRoughnessMap:j,specularMap:K,specularColorMap:_e,specularIntensityMap:Ie,transmission:We,transmissionMap:C,thicknessMap:Y,gradientMap:ae,opaque:g.transparent===!1&&g.blending===eo&&g.alphaToCoverage===!1,alphaMap:fe,alphaTest:pe,alphaHash:Se,combine:g.combine,mapUv:Oe&&p(g.map.channel),aoMapUv:Lt&&p(g.aoMap.channel),lightMapUv:Pt&&p(g.lightMap.channel),bumpMapUv:Kt&&p(g.bumpMap.channel),normalMapUv:Rt&&p(g.normalMap.channel),displacementMapUv:qt&&p(g.displacementMap.channel),emissiveMapUv:Vt&&p(g.emissiveMap.channel),metalnessMapUv:vn&&p(g.metalnessMap.channel),roughnessMapUv:mt&&p(g.roughnessMap.channel),anisotropyMapUv:Ye&&p(g.anisotropyMap.channel),clearcoatMapUv:A&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(g.sheenRoughnessMap.channel),specularMapUv:K&&p(g.specularMap.channel),specularColorMapUv:_e&&p(g.specularColorMap.channel),specularIntensityMapUv:Ie&&p(g.specularIntensityMap.channel),transmissionMapUv:C&&p(g.transmissionMap.channel),thicknessMapUv:Y&&p(g.thicknessMap.channel),alphaMapUv:fe&&p(g.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Rt||vt),vertexNormals:!!z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!z.attributes.uv&&(Oe||fe),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||z.attributes.normal===void 0&&Rt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Re,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:Oe&&g.map.isVideoTexture===!0&&ut.getTransfer(g.map.colorSpace)===bt,decodeVideoTextureEmissive:Vt&&g.emissiveMap.isVideoTexture===!0&&ut.getTransfer(g.emissiveMap.colorSpace)===bt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ni,flipSided:g.side===yn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ge&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&g.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function _(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)S.push(L),S.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(x(S,g),m(S,g)),S.push(g.customProgramCacheKey),S.join()}function x(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function m(g,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let S=d[g.type],L;if(S){let R=ki[S];L=os.clone(R.uniforms)}else L=g.uniforms;return L}function E(g,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new Jv(n,S,g,s),c.push(L),h.set(S,L)),L}function w(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){a.remove(g)}function M(){a.dispose()}return{getParameters:f,getProgramCacheKey:_,getUniforms:y,acquireProgram:E,releaseProgram:w,releaseShaderCache:T,programs:c,dispose:M}}function eb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function tb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Vp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Wp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,f,_,x,m){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:p,material:f,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:x,group:m},n[e]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=f,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=x,y.group=m),e++,y}function l(d,p,f,_,x,m,y){y.reversedDepth===!0&&(x=-x);let E=a(d,p,f,_,x,m);f.transmission>0?i.push(E):f.transparent===!0?s.push(E):t.push(E)}function c(d,p,f,_,x,m){let y=a(d,p,f,_,x,m);f.transmission>0?i.unshift(y):f.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,p){t.length>1&&t.sort(d||tb),i.length>1&&i.sort(p||Vp),s.length>1&&s.sort(p||Vp)}function u(){for(let d=e,p=n.length;d<p;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function nb(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Wp,n.set(i,[o])):s>=r.length?(o=new Wp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ib(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new ze};break;case"SpotLight":t={position:new P,direction:new P,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function sb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var rb=0;function ob(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ab(n){let e=new ib,t=sb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new wt,o=new wt;function a(c){let h=0,u=0,d=0,p=0,f=0,_=0,x=0,m=0,y=0,E=0,w=0,T=0,M=0,g=0,S=0,L=0;c.sort(ob);for(let F=0,G=c.length;F<G;F++){let D=c[F],z=D.color,$=D.intensity,J=D.distance,V=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Is?V=D.shadow.map.texture:V=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=z.r*$,u+=z.g*$,d+=z.b*$;else if(D.isSunLight){let ee=e.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,te=t.get(D);te.shadowIntensity=Z.intensity,te.shadowBias=Z.bias,te.shadowNormalBias=Z.normalBias,te.shadowRadius=Z.radius,te.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[f]=te,i.sunShadowMap[f]=V;let Te=Z.getViewportCount();for(let Re=0;Re<Te;Re++)i.sunShadowMatrix[_+Re]=Z.getMatrix(Re),i.sunShadowCascade[_+Re]=Z._cascadeData[Re];_+=Te,f++}i.sun[p]=ee,p++}else if(D.isDirectionalLight){let ee=e.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,te=t.get(D);te.shadowIntensity=Z.intensity,te.shadowBias=Z.bias,te.shadowNormalBias=Z.normalBias,te.shadowRadius=Z.radius,te.shadowMapSize=Z.mapSize,i.directionalShadow[x]=te,i.directionalShadowMap[x]=V,i.directionalShadowMatrix[x]=D.shadow.matrix,T++}i.directional[x]=ee,x++}else if(D.isSpotLight){let ee=e.get(D);ee.position.setFromMatrixPosition(D.matrixWorld),ee.color.copy(z).multiplyScalar($),ee.distance=J,ee.coneCos=Math.cos(D.angle),ee.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ee.decay=D.decay,i.spot[y]=ee;let Z=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,Z.updateMatrices(D),D.castShadow&&L++),i.spotLightMatrix[y]=Z.matrix,D.castShadow){let te=t.get(D);te.shadowIntensity=Z.intensity,te.shadowBias=Z.bias,te.shadowNormalBias=Z.normalBias,te.shadowRadius=Z.radius,te.shadowMapSize=Z.mapSize,i.spotShadow[y]=te,i.spotShadowMap[y]=V,g++}y++}else if(D.isRectAreaLight){let ee=e.get(D);ee.color.copy(z).multiplyScalar($),ee.halfWidth.set(D.width*.5,0,0),ee.halfHeight.set(0,D.height*.5,0),i.rectArea[E]=ee,E++}else if(D.isPointLight){let ee=e.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity),ee.distance=D.distance,ee.decay=D.decay,D.castShadow){let Z=D.shadow,te=t.get(D);te.shadowIntensity=Z.intensity,te.shadowBias=Z.bias,te.shadowNormalBias=Z.normalBias,te.shadowRadius=Z.radius,te.shadowMapSize=Z.mapSize,te.shadowCameraNear=Z.camera.near,te.shadowCameraFar=Z.camera.far,i.pointShadow[m]=te,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=D.shadow.matrix,M++}i.point[m]=ee,m++}else if(D.isHemisphereLight){let ee=e.get(D);ee.skyColor.copy(D.color).multiplyScalar($),ee.groundColor.copy(D.groundColor).multiplyScalar($),i.hemi[w]=ee,w++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==p||R.directionalLength!==x||R.pointLength!==m||R.spotLength!==y||R.rectAreaLength!==E||R.hemiLength!==w||R.numSunShadows!==f||R.numDirectionalShadows!==T||R.numPointShadows!==M||R.numSpotShadows!==g||R.numSpotMaps!==S)&&(i.sun.length=p,i.directional.length=x,i.spot.length=y,i.rectArea.length=E,i.point.length=m,i.hemi.length=w,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,R.sunLength=p,R.directionalLength=x,R.pointLength=m,R.spotLength=y,R.rectAreaLength=E,R.hemiLength=w,R.numSunShadows=f,R.numDirectionalShadows=T,R.numPointShadows=M,R.numSpotShadows=g,R.numSpotMaps=S,i.version=rb++)}function l(c,h){let u=0,d=0,p=0,f=0,_=0,x=0,m=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let w=c[y];if(w.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(m),u++}else if(w.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(w.isSpotLight){let T=i.spot[f];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(w.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),p++}else if(w.isHemisphereLight){let T=i.hemi[x];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Xp(n){let e=new ab(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function lb(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Xp(n),e.set(s,[a])):r>=o.length?(a=new Xp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hb=`uniform sampler2D shadow_pass;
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
}`,ub=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],db=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],$p=new wt,Sa=new P,Ou=new P;function fb(n,e,t){let i=new bs,s=new me,r=new me,o=new Ut,a=new Ol,l=new Fl,c={},h=t.maxTextureSize,u={[Cs]:yn,[yn]:Cs,[ni]:ni},d=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:cb,fragmentShader:hb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new gn;f.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ke(f,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let m=this.type;this.render=function(M,g,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;this.type===zf&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oa);let L=n.getRenderTarget(),R=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),G=n.state;G.setBlending(is),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let D=m!==this.type;D&&g.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach($=>$.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,$=M.length;z<$;z++){let J=M[z],V=J.shadow;if(V===void 0){qe("WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ee=V.getFrameExtents();s.multiply(ee),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,V.mapSize.y=r.y));let Z=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Z,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Qr){if(J.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Qt(s.x,s.y,{format:Is,type:ln,minFilter:Un,magFilter:Un,generateMipmaps:!1}),V.map.texture.name=J.name+".shadowMap",V.map.depthTexture=new ts(s.x,s.y,kn),V.map.depthTexture.name=J.name+".shadowMapDepth",V.map.depthTexture.format=Li,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Wt,V.map.depthTexture.magFilter=Wt}else J.isPointLight?(V.map=new Ta(s.x),V.map.depthTexture=new Xo(s.x,Mi)):(V.map=new Qt(s.x,s.y),V.map.depthTexture=new ts(s.x,s.y,Mi)),V.map.depthTexture.name=J.name+".shadowMap",V.map.depthTexture.format=Li,this.type===oa?(V.map.depthTexture.compareFunction=Z?wu:Su,V.map.depthTexture.minFilter=Un,V.map.depthTexture.magFilter=Un):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Wt,V.map.depthTexture.magFilter=Wt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let te=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();J.isPointLight!==!0&&V.updateMatrices(J,S);let Te=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let Re=0;Re<te;Re++){let et=V.getCamera(Re);if(J.isPointLight){let N=V.camera,q=V.matrix,de=J.distance||N.far;de!==N.far&&(N.far=de,N.updateProjectionMatrix()),Sa.setFromMatrixPosition(J.matrixWorld),N.position.copy(Sa),Ou.copy(N.position),Ou.add(ub[Re]),N.up.copy(db[Re]),N.lookAt(Ou),N.updateMatrixWorld(),q.makeTranslation(-Sa.x,-Sa.y,-Sa.z),$p.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),V._frustum.setFromProjectionMatrix($p,N.coordinateSystem,N.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,Re),n.clear();else{Re===0&&(n.setRenderTarget(V.map),n.clear());let N=V.getViewport(Re);o.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),G.viewport(o)}i=V.getFrustum(Re),w(g,S,et,J,Te,this.type)}V.isPointLightShadow!==!0&&this.type===Qr&&y(V,S),V.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(L,R,F)};function y(M,g){let S=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Qt(s.x,s.y,{format:Is,type:ln}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(g,null,S,d,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(g,null,S,p,_,null)}function E(M,g,S,L){let R=null,F=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)R=F;else if(R=S.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let G=R.uuid,D=g.uuid,z=c[G];z===void 0&&(z={},c[G]=z);let $=z[D];$===void 0&&($=R.clone(),z[D]=$,g.addEventListener("dispose",T)),R=$}if(R.visible=g.visible,R.wireframe=g.wireframe,L===Qr?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:u[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=n.properties.get(R);G.light=S}return R}function w(M,g,S,L,R,F){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&F===Qr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let z=e.update(M),$=M.material;if(Array.isArray($)){let J=z.groups;for(let V=0,ee=J.length;V<ee;V++){let Z=J[V],te=$[Z.materialIndex];if(te&&te.visible){let Te=E(M,te,L,F);M.onBeforeShadow(n,M,g,S,z,Te,Z),n.renderBufferDirect(S,null,z,Te,M,Z),M.onAfterShadow(n,M,g,S,z,Te,Z)}}}else if($.visible){let J=E(M,$,L,F);M.onBeforeShadow(n,M,g,S,z,J,null),n.renderBufferDirect(S,null,z,J,M,null),M.onAfterShadow(n,M,g,S,z,J,null)}}let D=M.children;for(let z=0,$=D.length;z<$;z++)w(D[z],g,S,L,R,F)}function T(M){M.target.removeEventListener("dispose",T);for(let S in c){let L=c[S],R=M.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function pb(n,e){function t(){let C=!1,Y=new Ut,ae=null,fe=new Ut(0,0,0,0);return{setMask:function(pe){ae!==pe&&!C&&(n.colorMask(pe,pe,pe,pe),ae=pe)},setLocked:function(pe){C=pe},setClear:function(pe,Se,Ge,re,nt){nt===!0&&(pe*=re,Se*=re,Ge*=re),Y.set(pe,Se,Ge,re),fe.equals(Y)===!1&&(n.clearColor(pe,Se,Ge,re),fe.copy(Y))},reset:function(){C=!1,ae=null,fe.set(-1,0,0,0)}}}function i(){let C=!1,Y=!1,ae=null,fe=null,pe=null;return{setReversed:function(Se){if(Y!==Se){let Ge=e.get("EXT_clip_control");Se?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Y=Se;let re=pe;pe=null,this.setClear(re)}},getReversed:function(){return Y},setTest:function(Se){Se?ue(n.DEPTH_TEST):Le(n.DEPTH_TEST)},setMask:function(Se){ae!==Se&&!C&&(n.depthMask(Se),ae=Se)},setFunc:function(Se){if(Y&&(Se=vp[Se]),fe!==Se){switch(Se){case gl:n.depthFunc(n.NEVER);break;case xl:n.depthFunc(n.ALWAYS);break;case _l:n.depthFunc(n.LESS);break;case Br:n.depthFunc(n.LEQUAL);break;case yl:n.depthFunc(n.EQUAL);break;case vl:n.depthFunc(n.GEQUAL);break;case bl:n.depthFunc(n.GREATER);break;case Ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=Se}},setLocked:function(Se){C=Se},setClear:function(Se){pe!==Se&&(pe=Se,Y&&(Se=1-Se),n.clearDepth(Se))},reset:function(){C=!1,ae=null,fe=null,pe=null,Y=!1}}}function s(){let C=!1,Y=null,ae=null,fe=null,pe=null,Se=null,Ge=null,re=null,nt=null;return{setTest:function(De){C||(De?ue(n.STENCIL_TEST):Le(n.STENCIL_TEST))},setMask:function(De){Y!==De&&!C&&(n.stencilMask(De),Y=De)},setFunc:function(De,we,it){(ae!==De||fe!==we||pe!==it)&&(n.stencilFunc(De,we,it),ae=De,fe=we,pe=it)},setOp:function(De,we,it){(Se!==De||Ge!==we||re!==it)&&(n.stencilOp(De,we,it),Se=De,Ge=we,re=it)},setLocked:function(De){C=De},setClear:function(De){nt!==De&&(n.clearStencil(De),nt=De)},reset:function(){C=!1,Y=null,ae=null,fe=null,pe=null,Se=null,Ge=null,re=null,nt=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],_=null,x=!1,m=null,y=null,E=null,w=null,T=null,M=null,g=null,S=new ze(0,0,0),L=0,R=!1,F=null,G=null,D=null,z=null,$=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ee=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(Z)[1]),V=ee>=1):Z.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),V=ee>=2);let te=null,Te={},Re=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),N=new Ut().fromArray(Re),q=new Ut().fromArray(et);function de(C,Y,ae,fe){let pe=new Uint8Array(4),Se=n.createTexture();n.bindTexture(C,Se),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<ae;Ge++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(Y+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return Se}let ve={};ve[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),ve[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ve[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(n.DEPTH_TEST),o.setFunc(Br),Rt(!1),qt(hu),ue(n.CULL_FACE),Pt(is);function ue(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function Le(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function Et(C,Y){return C===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===Y&&d[n.READ_FRAMEBUFFER]===Y?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Y),d[n.DRAW_FRAMEBUFFER]=Y,d[n.READ_FRAMEBUFFER]=Y,!0):d[C]===Y?!1:(n.bindFramebuffer(C,Y),d[C]=Y,!0)}function Oe(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),d[C]||null}function Qe(C,Y){let ae=f,fe=!1;if(C){ae=p.get(Y),ae===void 0&&(ae=[],p.set(Y,ae));let pe=C.textures;if(ae.length!==pe.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,Ge=pe.length;Se<Ge;Se++)ae[Se]=n.COLOR_ATTACHMENT0+Se;ae.length=pe.length,fe=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,fe=!0);fe&&n.drawBuffers(ae)}function At(C){return _!==C?(n.useProgram(C),_=C,!0):!1}let tt={[ar]:n.FUNC_ADD,[Hf]:n.FUNC_SUBTRACT,[Vf]:n.FUNC_REVERSE_SUBTRACT};tt[Wf]=n.MIN,tt[Xf]=n.MAX;let Lt={[$f]:n.ZERO,[qf]:n.ONE,[Yf]:n.SRC_COLOR,[fu]:n.SRC_ALPHA,[ep]:n.SRC_ALPHA_SATURATE,[jf]:n.DST_COLOR,[Jf]:n.DST_ALPHA,[Zf]:n.ONE_MINUS_SRC_COLOR,[pu]:n.ONE_MINUS_SRC_ALPHA,[Qf]:n.ONE_MINUS_DST_COLOR,[Kf]:n.ONE_MINUS_DST_ALPHA,[tp]:n.CONSTANT_COLOR,[np]:n.ONE_MINUS_CONSTANT_COLOR,[ip]:n.CONSTANT_ALPHA,[sp]:n.ONE_MINUS_CONSTANT_ALPHA};function Pt(C,Y,ae,fe,pe,Se,Ge,re,nt,De){if(C===is){x===!0&&(Le(n.BLEND),x=!1);return}if(x===!1&&(ue(n.BLEND),x=!0),C!==Gf){if(C!==m||De!==R){if((y!==ar||T!==ar)&&(n.blendEquation(n.FUNC_ADD),y=ar,T=ar),De)switch(C){case eo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case or:n.blendFunc(n.ONE,n.ONE);break;case uu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case du:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$e("WebGLState: Invalid blending: ",C);break}else switch(C){case eo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uu:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case du:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",C);break}E=null,w=null,M=null,g=null,S.set(0,0,0),L=0,m=C,R=De}return}pe=pe||Y,Se=Se||ae,Ge=Ge||fe,(Y!==y||pe!==T)&&(n.blendEquationSeparate(tt[Y],tt[pe]),y=Y,T=pe),(ae!==E||fe!==w||Se!==M||Ge!==g)&&(n.blendFuncSeparate(Lt[ae],Lt[fe],Lt[Se],Lt[Ge]),E=ae,w=fe,M=Se,g=Ge),(re.equals(S)===!1||nt!==L)&&(n.blendColor(re.r,re.g,re.b,nt),S.copy(re),L=nt),m=C,R=!1}function Kt(C,Y){C.side===ni?Le(n.CULL_FACE):ue(n.CULL_FACE);let ae=C.side===yn;Y&&(ae=!ae),Rt(ae),C.blending===eo&&C.transparent===!1?Pt(is):Pt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let fe=C.stencilWrite;a.setTest(fe),fe&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),vn(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Le(n.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(C){F!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),F=C)}function qt(C){C!==kf?(ue(n.CULL_FACE),C!==G&&(C===hu?n.cullFace(n.BACK):C===Bf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Le(n.CULL_FACE),G=C}function Vt(C){C!==D&&(V&&n.lineWidth(C),D=C)}function vn(C,Y,ae){C?(ue(n.POLYGON_OFFSET_FILL),(z!==Y||$!==ae)&&(z=Y,$=ae,o.getReversed()&&(Y=-Y,ae=-ae),n.polygonOffset(Y,ae))):Le(n.POLYGON_OFFSET_FILL)}function mt(C){C?ue(n.SCISSOR_TEST):Le(n.SCISSOR_TEST)}function vt(C){C===void 0&&(C=n.TEXTURE0+J-1),te!==C&&(n.activeTexture(C),te=C)}function k(C,Y,ae){ae===void 0&&(te===null?ae=n.TEXTURE0+J-1:ae=te);let fe=Te[ae];fe===void 0&&(fe={type:void 0,texture:void 0},Te[ae]=fe),(fe.type!==C||fe.texture!==Y)&&(te!==ae&&(n.activeTexture(ae),te=ae),n.bindTexture(C,Y||ve[C]),fe.type=C,fe.texture=Y)}function bn(){let C=Te[te];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Ct(){try{n.compressedTexImage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function Dt(){try{n.compressedTexImage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function ge(){try{n.texSubImage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function Yt(){try{n.texSubImage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function We(){try{n.compressedTexSubImage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function Ye(){try{n.compressedTexSubImage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function A(){try{n.texStorage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function b(){try{n.texStorage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function H(){try{n.texImage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function oe(){try{n.texImage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function Q(C){return u[C]!==void 0?u[C]:n.getParameter(C)}function xe(C,Y){u[C]!==Y&&(n.pixelStorei(C,Y),u[C]=Y)}function ye(C){N.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),N.copy(C))}function j(C){q.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),q.copy(C))}function K(C,Y){let ae=c.get(Y);ae===void 0&&(ae=new WeakMap,c.set(Y,ae));let fe=ae.get(C);fe===void 0&&(fe=n.getUniformBlockIndex(Y,C.name),n.uniformBlockBinding(Y,fe,fe),ae.set(C,fe))}function _e(C,Y,ae){let pe=c.get(Y).get(C);l[pe]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,pe,ae),l[pe]=ae)}function Ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},te=null,Te={},d={},l={},p=new WeakMap,f=[],_=null,x=!1,m=null,y=null,E=null,w=null,T=null,M=null,g=null,S=new ze(0,0,0),L=0,R=!1,F=null,G=null,D=null,z=null,$=null,N.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Le,bindFramebuffer:Et,getBoundFramebuffer:Oe,drawBuffers:Qe,useProgram:At,setBlending:Pt,setMaterial:Kt,setFlipSided:Rt,setCullFace:qt,setLineWidth:Vt,setPolygonOffset:vn,setScissorTest:mt,activeTexture:vt,bindTexture:k,unbindTexture:bn,compressedTexImage2D:Ct,compressedTexImage3D:Dt,texImage2D:H,texImage3D:oe,pixelStorei:xe,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:_e,texStorage2D:A,texStorage3D:b,texSubImage2D:ge,texSubImage3D:Yt,compressedTexSubImage2D:We,compressedTexSubImage3D:Ye,scissor:ye,viewport:j,reset:Ie}}function mb(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,_=new FinalizationRegistry(A=>f.delete(A)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,b){return x?new OffscreenCanvas(A,b):ko("canvas")}function y(A,b,H){let oe=1,Q=Ye(A);if((Q.width>H||Q.height>H)&&(oe=H/Math.max(Q.width,Q.height)),oe<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let xe=Math.floor(oe*Q.width),ye=Math.floor(oe*Q.height);d===void 0&&(d=m(xe,ye));let j=b?m(xe,ye):d;return j.width=xe,j.height=ye,j.getContext("2d").drawImage(A,0,0,xe,ye),qe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+xe+"x"+ye+")."),j}else return"data"in A&&qe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function E(A){return A.type===kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function w(A){n.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(A,b,H,oe,Q,xe=!1){if(A!==null){if(n[A]!==void 0)return n[A];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ye;oe&&(ye=e.get("EXT_texture_norm16"),ye||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===n.RED&&(H===n.FLOAT&&(j=n.R32F),H===n.HALF_FLOAT&&(j=n.R16F),H===n.UNSIGNED_BYTE&&(j=n.R8),H===n.UNSIGNED_SHORT&&ye&&(j=ye.R16_EXT),H===n.SHORT&&ye&&(j=ye.R16_SNORM_EXT)),b===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.R8UI),H===n.UNSIGNED_SHORT&&(j=n.R16UI),H===n.UNSIGNED_INT&&(j=n.R32UI),H===n.BYTE&&(j=n.R8I),H===n.SHORT&&(j=n.R16I),H===n.INT&&(j=n.R32I)),b===n.RG&&(H===n.FLOAT&&(j=n.RG32F),H===n.HALF_FLOAT&&(j=n.RG16F),H===n.UNSIGNED_BYTE&&(j=n.RG8),H===n.UNSIGNED_SHORT&&ye&&(j=ye.RG16_EXT),H===n.SHORT&&ye&&(j=ye.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RG8UI),H===n.UNSIGNED_SHORT&&(j=n.RG16UI),H===n.UNSIGNED_INT&&(j=n.RG32UI),H===n.BYTE&&(j=n.RG8I),H===n.SHORT&&(j=n.RG16I),H===n.INT&&(j=n.RG32I)),b===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGB8UI),H===n.UNSIGNED_SHORT&&(j=n.RGB16UI),H===n.UNSIGNED_INT&&(j=n.RGB32UI),H===n.BYTE&&(j=n.RGB8I),H===n.SHORT&&(j=n.RGB16I),H===n.INT&&(j=n.RGB32I)),b===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),H===n.UNSIGNED_INT&&(j=n.RGBA32UI),H===n.BYTE&&(j=n.RGBA8I),H===n.SHORT&&(j=n.RGBA16I),H===n.INT&&(j=n.RGBA32I)),b===n.RGB&&(H===n.UNSIGNED_SHORT&&ye&&(j=ye.RGB16_EXT),H===n.SHORT&&ye&&(j=ye.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),b===n.RGBA){let K=xe?Fo:ut.getTransfer(Q);H===n.FLOAT&&(j=n.RGBA32F),H===n.HALF_FLOAT&&(j=n.RGBA16F),H===n.UNSIGNED_BYTE&&(j=K===bt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&ye&&(j=ye.RGBA16_EXT),H===n.SHORT&&ye&&(j=ye.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function g(A,b){let H;return A?b===null||b===Mi||b===hr?H=n.DEPTH24_STENCIL8:b===kn?H=n.DEPTH32F_STENCIL8:b===to&&(H=n.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Mi||b===hr?H=n.DEPTH_COMPONENT24:b===kn?H=n.DEPTH_COMPONENT32F:b===to&&(H=n.DEPTH_COMPONENT16),H}function S(A,b){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==Wt&&A.minFilter!==Un?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function L(A){let b=new WeakRef(A);i.get(A).__ref=b,f.add(b),_.register(A,b,b)}function R(A){let b=i.get(A).__ref;b!==void 0&&(f.delete(b),_.unregister(b))}function F(A){D(A.target)}function G(A){z(A.target)}function D(A){A.removeEventListener("dispose",F),R(A),J(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function z(A){A.removeEventListener("dispose",G),R(A),ee(A)}function $(){for(let A of f){let b=A.deref();b!==void 0&&(b.isRenderTarget===!0?z(b):D(b))}f.clear(),u.clear()}function J(A){let b=i.get(A);if(b.__webglInit===void 0)return;let H=A.source,oe=p.get(H);if(oe){let Q=oe[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&V(A),Object.keys(oe).length===0&&p.delete(H)}i.remove(A)}function V(A){let b=i.get(A);n.deleteTexture(b.__webglTexture);let H=A.source,oe=p.get(H);delete oe[b.__cacheKey],o.memory.textures--}function ee(A){let b=i.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&D(H),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let xe=0;xe<b.__webglFramebuffer[Q].length;xe++)n.deleteFramebuffer(b.__webglFramebuffer[Q][xe]);else n.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)n.deleteFramebuffer(b.__webglFramebuffer[Q]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let oe=A.textures;for(let Q=0,xe=oe.length;Q<xe;Q++){let ye=i.get(oe[Q]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),o.memory.textures--),i.remove(oe[Q])}i.remove(A)}let Z=0;function te(){Z=0}function Te(){return Z}function Re(A){Z=A}function et(){let A=Z;return A>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,A}function N(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function q(A,b){let H=i.get(A);if(A.isVideoTexture&&Yt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let oe=A.image;if(oe===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(H,A,b);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+b)}function de(A,b){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){Pt(H,A,b);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+b)}function ve(A,b){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){Pt(H,A,b);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+b)}function ue(A,b){let H=i.get(A);if(A.version>0&&H.__version!==A.version){Kt(H,A,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+b)}let Le={[zr]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[Sl]:n.MIRRORED_REPEAT},Et={[Wt]:n.NEAREST,[Jl]:n.NEAREST_MIPMAP_NEAREST,[gu]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[ap]:n.LINEAR_MIPMAP_NEAREST,[cr]:n.LINEAR_MIPMAP_LINEAR},Oe={[up]:n.NEVER,[Tu]:n.ALWAYS,[dp]:n.LESS,[Su]:n.LEQUAL,[fp]:n.EQUAL,[wu]:n.GEQUAL,[pp]:n.GREATER,[mp]:n.NOTEQUAL};function Qe(A,b){let H=b.magFilter,oe=b.minFilter;if(b.type===kn&&b.format!==Li&&b.format!==Oi&&e.has("OES_texture_float_linear")===!1&&((H!==Wt||oe!==Wt&&oe!==Jl)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Wt,oe=oe!==Wt&&oe!==Un&&b.mipmaps.length>0?Jl:Wt),n.texParameteri(A,n.TEXTURE_WRAP_S,Le[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Le[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Le[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Et[H]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Et[oe]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Oe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Wt||b.minFilter!==gu&&b.minFilter!==cr||b.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function At(A,b){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",F),L(b));let oe=b.source,Q=p.get(oe);Q===void 0&&(Q={},p.set(oe,Q));let xe=N(b);if(xe!==A.__cacheKey){Q[xe]===void 0&&(Q[xe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[xe].usedTimes++;let ye=Q[A.__cacheKey];ye!==void 0&&(Q[A.__cacheKey].usedTimes--,ye.usedTimes===0&&V(b)),A.__cacheKey=xe,A.__webglTexture=Q[xe].texture}return H}function tt(A,b,H){return Math.floor(Math.floor(A/H)/b)}function Lt(A,b,H,oe){let xe=A.updateRanges;if(xe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,H,oe,b.data);else{xe.sort((Ie,C)=>Ie.start-C.start);let ye=0;for(let Ie=1;Ie<xe.length;Ie++){let C=xe[ye],Y=xe[Ie],ae=C.start+C.count,fe=tt(Y.start,b.width,4),pe=tt(C.start,b.width,4);Y.start<=ae+1&&fe===pe&&tt(Y.start+Y.count-1,b.width,4)===fe?C.count=Math.max(C.count,Y.start+Y.count-C.start):(++ye,xe[ye]=Y)}xe.length=ye+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),_e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Ie=0,C=xe.length;Ie<C;Ie++){let Y=xe[Ie],ae=Math.floor(Y.start/4),fe=Math.ceil(Y.count/4),pe=ae%b.width,Se=Math.floor(ae/b.width),Ge=fe,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(n.TEXTURE_2D,0,pe,Se,Ge,re,H,oe,b.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function Pt(A,b,H){let oe=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(oe=n.TEXTURE_3D);let Q=At(A,b),xe=b.source;t.bindTexture(oe,A.__webglTexture,n.TEXTURE0+H);let ye=i.get(xe);if(xe.version!==ye.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let re=ut.getPrimaries(ut.workingColorSpace),nt=b.colorSpace===rs?null:ut.getPrimaries(b.colorSpace),De=b.colorSpace===rs||re===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let K=y(b.image,!1,s.maxTextureSize);K=We(b,K);let _e=r.convert(b.format,b.colorSpace),Ie=r.convert(b.type),C=M(b.internalFormat,_e,Ie,b.normalized,b.colorSpace,b.isVideoTexture);Qe(oe,b);let Y,ae=b.mipmaps,fe=b.isVideoTexture!==!0,pe=ye.__version===void 0||Q===!0,Se=xe.dataReady,Ge=S(b,K);if(b.isDepthTexture)C=g(b.format===Oi,b.type),pe&&(fe?t.texStorage2D(n.TEXTURE_2D,1,C,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,C,K.width,K.height,0,_e,Ie,null));else if(b.isDataTexture)if(ae.length>0){fe&&pe&&t.texStorage2D(n.TEXTURE_2D,Ge,C,ae[0].width,ae[0].height);for(let re=0,nt=ae.length;re<nt;re++)Y=ae[re],fe?Se&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Y.width,Y.height,_e,Ie,Y.data):t.texImage2D(n.TEXTURE_2D,re,C,Y.width,Y.height,0,_e,Ie,Y.data);b.generateMipmaps=!1}else fe?(pe&&t.texStorage2D(n.TEXTURE_2D,Ge,C,K.width,K.height),Se&&Lt(b,K,_e,Ie)):t.texImage2D(n.TEXTURE_2D,0,C,K.width,K.height,0,_e,Ie,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){fe&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ge,C,ae[0].width,ae[0].height,K.depth);for(let re=0,nt=ae.length;re<nt;re++)if(Y=ae[re],b.format!==Si)if(_e!==null)if(fe){if(Se)if(b.layerUpdates.size>0){let De=Nu(Y.width,Y.height,b.format,b.type);for(let we of b.layerUpdates){let it=Y.data.subarray(we*De/Y.data.BYTES_PER_ELEMENT,(we+1)*De/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,we,Y.width,Y.height,1,_e,it)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,Y.width,Y.height,K.depth,_e,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,C,Y.width,Y.height,K.depth,0,Y.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,Y.width,Y.height,K.depth,_e,Ie,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,C,Y.width,Y.height,K.depth,0,_e,Ie,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{fe&&pe&&t.texStorage2D(n.TEXTURE_2D,Ge,C,ae[0].width,ae[0].height);for(let re=0,nt=ae.length;re<nt;re++)Y=ae[re],b.format!==Si?_e!==null?fe?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,Y.width,Y.height,_e,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,re,C,Y.width,Y.height,0,Y.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Se&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Y.width,Y.height,_e,Ie,Y.data):t.texImage2D(n.TEXTURE_2D,re,C,Y.width,Y.height,0,_e,Ie,Y.data)}else if(b.isDataArrayTexture)if(fe){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ge,C,K.width,K.height,K.depth),Se)if(b.layerUpdates.size>0){let re=Nu(K.width,K.height,b.format,b.type);for(let nt of b.layerUpdates){let De=K.data.subarray(nt*re/K.data.BYTES_PER_ELEMENT,(nt+1)*re/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,K.width,K.height,1,_e,Ie,De)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,_e,Ie,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,C,K.width,K.height,K.depth,0,_e,Ie,K.data);else if(b.isData3DTexture)fe?(pe&&t.texStorage3D(n.TEXTURE_3D,Ge,C,K.width,K.height,K.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,_e,Ie,K.data)):t.texImage3D(n.TEXTURE_3D,0,C,K.width,K.height,K.depth,0,_e,Ie,K.data);else if(b.isFramebufferTexture){if(pe)if(fe)t.texStorage2D(n.TEXTURE_2D,Ge,C,K.width,K.height);else{let re=K.width,nt=K.height;for(let De=0;De<Ge;De++)t.texImage2D(n.TEXTURE_2D,De,C,re,nt,0,_e,Ie,null),re>>=1,nt>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let re=n.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==re){re.appendChild(K),u.add(b),re.onpaint=it=>{let U=it.changedElements;for(let se of u)U.includes(se.image)&&(se.needsUpdate=!0)},re.requestPaint();return}let nt;try{nt=re.getElementImageDefaultSize(K)}catch(it){if(it.name!=="InvalidStateError")throw it;re.requestPaint();return}let De=Math.ceil(nt.width),we=Math.ceil(nt.height);if(De===0||we===0)return;(pe||A.__width!==De||A.__height!==we)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,De,we,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=De,A.__height=we),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:De,height:we}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ae.length>0){if(fe&&pe){let re=Ye(ae[0]);t.texStorage2D(n.TEXTURE_2D,Ge,C,re.width,re.height)}for(let re=0,nt=ae.length;re<nt;re++)Y=ae[re],fe?Se&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,_e,Ie,Y):t.texImage2D(n.TEXTURE_2D,re,C,_e,Ie,Y);b.generateMipmaps=!1}else if(fe){if(pe){let re=Ye(K);t.texStorage2D(n.TEXTURE_2D,Ge,C,re.width,re.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Ie,K)}else t.texImage2D(n.TEXTURE_2D,0,C,_e,Ie,K);E(b)&&b.mipmapsAutoUpdate===!0&&w(oe),ye.__version=xe.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Kt(A,b,H){if(b.image.length!==6)return;let oe=At(A,b),Q=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+H);let xe=i.get(Q);if(Q.version!==xe.__version||oe===!0){t.activeTexture(n.TEXTURE0+H);let ye=ut.getPrimaries(ut.workingColorSpace),j=b.colorSpace===rs?null:ut.getPrimaries(b.colorSpace),K=b.colorSpace===rs||ye===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let _e=b.isCompressedTexture||b.image[0].isCompressedTexture,Ie=b.image[0]&&b.image[0].isDataTexture,C=[];for(let we=0;we<6;we++)!_e&&!Ie?C[we]=y(b.image[we],!0,s.maxCubemapSize):C[we]=Ie?b.image[we].image:b.image[we],C[we]=We(b,C[we]);let Y=C[0],ae=r.convert(b.format,b.colorSpace),fe=r.convert(b.type),pe=M(b.internalFormat,ae,fe,b.normalized,b.colorSpace),Se=b.isVideoTexture!==!0,Ge=xe.__version===void 0||oe===!0,re=Q.dataReady,nt=S(b,Y);Qe(n.TEXTURE_CUBE_MAP,b);let De;if(b.isDepthTexture){if(pe=g(b.format===Oi,b.type),Ge)if(Se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,pe,Y.width,Y.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,pe,Y.width,Y.height,0,ae,fe,null)}else if(_e){Se&&Ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,nt,pe,Y.width,Y.height);for(let we=0;we<6;we++){De=C[we].mipmaps;for(let it=0;it<De.length;it++){let U=De[it];b.format!==Si?ae!==null?Se?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,it,0,0,U.width,U.height,ae,U.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,it,pe,U.width,U.height,0,U.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,it,0,0,U.width,U.height,ae,fe,U.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,it,pe,U.width,U.height,0,ae,fe,U.data)}}}else{if(De=b.mipmaps,Se&&Ge){De.length>0&&nt++;let we=Ye(C[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,nt,pe,we.width,we.height)}for(let we=0;we<6;we++)if(Ie){Se?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,C[we].width,C[we].height,ae,fe,C[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,pe,C[we].width,C[we].height,0,ae,fe,C[we].data);for(let it=0;it<De.length;it++){let se=De[it].image[we].image;Se?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,it+1,0,0,se.width,se.height,ae,fe,se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,it+1,pe,se.width,se.height,0,ae,fe,se.data)}}else{Se?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ae,fe,C[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,pe,ae,fe,C[we]);for(let it=0;it<De.length;it++){let U=De[it];Se?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,it+1,0,0,ae,fe,U.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,it+1,pe,ae,fe,U.image[we])}}}E(b)&&b.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),xe.__version=Q.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Rt(A,b,H,oe,Q,xe){let ye=r.convert(H.format,H.colorSpace),j=r.convert(H.type),K=M(H.internalFormat,ye,j,H.normalized,H.colorSpace),_e=i.get(b),Ie=i.get(H);if(Ie.__renderTarget=b,!_e.__hasExternalTextures){let C=Math.max(1,b.width>>xe),Y=Math.max(1,b.height>>xe);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,xe,K,C,Y,b.depth,0,ye,j,null):t.texImage2D(Q,xe,K,C,Y,0,ye,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ge(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,Q,Ie.__webglTexture,0,Dt(b)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,Q,Ie.__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(A,b,H){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){let oe=b.depthTexture,Q=oe&&oe.isDepthTexture?oe.type:null,xe=g(b.stencilBuffer,Q),ye=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt(b),xe,b.width,b.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt(b),xe,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,xe,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,A)}else{let oe=b.textures;for(let Q=0;Q<oe.length;Q++){let xe=oe[Q],ye=r.convert(xe.format,xe.colorSpace),j=r.convert(xe.type),K=M(xe.internalFormat,ye,j,xe.normalized,xe.colorSpace);ge(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt(b),K,b.width,b.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt(b),K,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,K,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Vt(A,b,H){let oe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(b.depthTexture);Q.__renderTarget=b;let xe=oe?b.depthTexture.image[0]:b.depthTexture.image;(!Q.__webglTexture||xe.width!==b.width||xe.height!==b.height)&&(xe.width=b.width,xe.height=b.height,b.depthTexture.needsUpdate=!0),oe?ue(b.depthTexture,0):q(b.depthTexture,0);let ye=Q.__webglTexture,j=Dt(b),K=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,_e=b.depthTexture.format===Oi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Li)ge(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,K,ye,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,_e,K,ye,0);else if(b.depthTexture.format===Oi)ge(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,K,ye,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,_e,K,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vn(A){let b=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let oe=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),oe){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,oe.removeEventListener("dispose",Q)};oe.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=oe}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let oe=0;oe<6;oe++)Vt(b.__webglFramebuffer[oe],A,oe);else A.texture.mipmaps.length>0?Vt(b.__webglFramebuffer[0],A,0):Vt(b.__webglFramebuffer,A,0);else if(H){b.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[oe]),b.__webglDepthbuffer[oe]===void 0)b.__webglDepthbuffer[oe]=n.createRenderbuffer(),qt(b.__webglDepthbuffer[oe],A,!1);else{let Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,xe)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),qt(b.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,xe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(A,b,H){let oe=i.get(A);b!==void 0&&Rt(oe.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&vn(A)}function vt(A){let b=A.texture,H=i.get(A),oe=i.get(b);A.addEventListener("dispose",G),L(A);let Q=A.textures,xe=A.isWebGLCubeRenderTarget===!0,ye=Q.length>1;if(ye||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=b.version,o.memory.textures++),xe){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let K=0;K<b.mipmaps.length;K++)H.__webglFramebuffer[j][K]=n.createFramebuffer()}else H.__webglFramebuffer[j]=n.createFramebuffer()}else{if(b.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)H.__webglFramebuffer[j]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ye)for(let j=0,K=Q.length;j<K;j++){let _e=i.get(Q[j]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&ge(A)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<Q.length;j++){let K=Q[j];H.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let _e=r.convert(K.format,K.colorSpace),Ie=r.convert(K.type),C=M(K.internalFormat,_e,Ie,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),Y=Dt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,C,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,H.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),qt(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),Qe(n.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)Rt(H.__webglFramebuffer[j][K],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,K);else Rt(H.__webglFramebuffer[j],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);E(b)?w(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let j=0,K=Q.length;j<K;j++){let _e=Q[j],Ie=i.get(_e),C=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(C,Ie.__webglTexture),Qe(C,_e),Rt(H.__webglFramebuffer,A,_e,n.COLOR_ATTACHMENT0+j,C,0),E(_e)&&w(C)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,oe.__webglTexture),Qe(j,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)Rt(H.__webglFramebuffer[K],A,b,n.COLOR_ATTACHMENT0,j,K);else Rt(H.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,j,0);E(b)?w(j):b.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&vn(A)}function k(A){let b=A.textures;for(let H=0,oe=b.length;H<oe;H++){let Q=b[H];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let xe=T(A),ye=i.get(Q).__webglTexture;t.bindTexture(xe,ye),w(xe),t.unbindTexture()}}}let bn=[];function Ct(A){if(A.samples>0){if(ge(A)===!1){let b=A.textures,H=A.width,oe=A.height,Q=n.COLOR_BUFFER_BIT,xe=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(A),j=b.length>1;if(j)for(let _e=0;_e<b.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let _e=0;_e<b.length;_e++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[_e]);let Ie=i.get(b[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ie,0)}n.blitFramebuffer(0,0,H,oe,0,0,H,oe,Q,n.NEAREST),l===!0&&(bn.length=0,bn.push(n.COLOR_ATTACHMENT0+_e),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&bn.push(xe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,bn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let _e=0;_e<b.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,ye.__webglColorRenderbuffer[_e]);let Ie=i.get(b[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Ie,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Dt(A){return Math.min(s.maxSamples,A.samples)}function ge(A){let b=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Yt(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function We(A,b){let H=A.colorSpace,oe=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Oo&&H!==rs&&(ut.getTransfer(H)===bt?(oe!==Si||Q!==Xn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",H)),b}function Ye(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=te,this.getTextureUnits=Te,this.setTextureUnits=Re,this.setTexture2D=q,this.setTexture2DArray=de,this.setTexture3D=ve,this.setTextureCube=ue,this.rebindTextures=mt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=vn,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=ge,this.dispose=$}function gb(n,e){function t(i,s=rs){let r,o=ut.getTransfer(s);if(i===Xn)return n.UNSIGNED_BYTE;if(i===jl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===xu)return n.BYTE;if(i===_u)return n.SHORT;if(i===to)return n.UNSIGNED_SHORT;if(i===Kl)return n.INT;if(i===Mi)return n.UNSIGNED_INT;if(i===kn)return n.FLOAT;if(i===ln)return n.HALF_FLOAT;if(i===bu)return n.ALPHA;if(i===Mu)return n.RGB;if(i===Si)return n.RGBA;if(i===Li)return n.DEPTH_COMPONENT;if(i===Oi)return n.DEPTH_STENCIL;if(i===ec)return n.RED;if(i===tc)return n.RED_INTEGER;if(i===Is)return n.RG;if(i===nc)return n.RG_INTEGER;if(i===ic)return n.RGBA_INTEGER;if(i===ma||i===ga||i===xa||i===_a)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sc||i===rc||i===oc||i===ac)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lc||i===cc||i===hc||i===uc||i===dc||i===ya||i===fc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===lc||i===cc)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===hc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===uc)return r.COMPRESSED_R11_EAC;if(i===dc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ya)return r.COMPRESSED_RG11_EAC;if(i===fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===pc||i===mc||i===gc||i===xc||i===_c||i===yc||i===vc||i===bc||i===Mc||i===Sc||i===wc||i===Tc||i===Ec||i===Ac)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_c)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ec)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ac)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rc||i===Cc||i===Pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Rc)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ic||i===Lc||i===va||i===Dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ic)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var xb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_b=`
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

}`,Wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new $o(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new xn({vertexShader:xb,fragmentShader:_b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends bi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,_=typeof XRWebGLBinding<"u",x=new Wu,m={},y=t.getContextAttributes(),E=null,w=null,T=[],M=[],g=new me,S=null,L=null,R=new an;R.viewport=new Ut;let F=new an;F.viewport=new Ut;let G=[R,F],D=new Yl,z=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let q=T[N];return q===void 0&&(q=new Xr,T[N]=q),q.getTargetRaySpace()},this.getControllerGrip=function(N){let q=T[N];return q===void 0&&(q=new Xr,T[N]=q),q.getGripSpace()},this.getHand=function(N){let q=T[N];return q===void 0&&(q=new Xr,T[N]=q),q.getHandSpace()};function J(N){let q=M.indexOf(N.inputSource);if(q===-1)return;let de=T[q];de!==void 0&&(de.update(N.inputSource,N.frame,c||o),de.dispatchEvent({type:N.type,data:N.inputSource}))}function V(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ee);for(let N=0;N<T.length;N++){let q=M[N];q!==null&&(M[N]=null,T[N].disconnect(q))}z=null,$=null,x.reset();for(let N in m)delete m[N];if(e.setRenderTarget(E),p=null,d=null,u=null,s=null,w=null,et.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),L!==null){let N=L.camera;N.fov=L.fov,N.zoom=L.zoom,N.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,ve=null,ue=null;y.depth&&(ue=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=y.stencil?Oi:Li,ve=y.stencil?hr:Mi);let Le={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Qt(d.textureWidth,d.textureHeight,{format:Si,type:Xn,depthTexture:new ts(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let de={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Qt(p.framebufferWidth,p.framebufferHeight,{format:Si,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ee(N){for(let q=0;q<N.removed.length;q++){let de=N.removed[q],ve=M.indexOf(de);ve>=0&&(M[ve]=null,T[ve].disconnect(de))}for(let q=0;q<N.added.length;q++){let de=N.added[q],ve=M.indexOf(de);if(ve===-1){for(let Le=0;Le<T.length;Le++)if(Le>=M.length){M.push(de),ve=Le;break}else if(M[Le]===null){M[Le]=de,ve=Le;break}if(ve===-1)break}let ue=T[ve];ue&&ue.connect(de)}}function Z(N,q){q===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(q.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let q=N.near,de=N.far;x.texture!==null&&(x.depthNear>0&&(q=x.depthNear),x.depthFar>0&&(de=x.depthFar)),D.near=F.near=R.near=q,D.far=F.far=R.far=de,(z!==D.near||$!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,$=D.far),D.layers.mask=N.layers.mask|6,R.layers.mask=D.layers.mask&-5,F.layers.mask=D.layers.mask&-3;let ve=N.parent,ue=D.cameras;Z(D,ve);for(let Le=0;Le<ue.length;Le++)Z(ue[Le],ve);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&N.isPerspectiveCamera&&(L={camera:N,fov:N.fov,zoom:N.zoom}),te(N,D,ve)};function te(N,q,de){de===null?N.matrix.copy(q.matrixWorld):(N.matrix.copy(de.matrixWorld),N.matrix.invert(),N.matrix.multiply(q.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(q.projectionMatrix),N.projectionMatrixInverse.copy(q.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=js*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(N){l=N,d!==null&&(d.fixedFoveation=N),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=N)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(D)},this.getCameraTexture=function(N){return m[N]};let Te=null;function Re(N,q){if(h=q.getViewerPose(c||o),f=q,h!==null){let de=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let ve=!1;de.length!==D.cameras.length&&(D.cameras.length=0,ve=!0);for(let Oe=0;Oe<de.length;Oe++){let Qe=de[Oe],At=null;if(p!==null)At=p.getViewport(Qe);else{let Lt=u.getViewSubImage(d,Qe);At=Lt.viewport,Oe===0&&(e.setRenderTargetTextures(w,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(w))}let tt=G[Oe];tt===void 0&&(tt=new an,tt.layers.enable(Oe),tt.viewport=new Ut,G[Oe]=tt),tt.matrix.fromArray(Qe.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Qe.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(At.x,At.y,At.width,At.height),Oe===0&&(D.matrix.copy(tt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ve===!0&&D.cameras.push(tt)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Oe=u.getDepthInformation(de[0]);Oe&&Oe.isValid&&Oe.texture&&x.init(Oe,s.renderState)}if(ue&&ue.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Oe=0;Oe<de.length;Oe++){let Qe=de[Oe].camera;if(Qe){let At=m[Qe];At||(At=new $o,m[Qe]=At);let tt=u.getCameraImage(Qe);At.sourceTexture=tt}}}}for(let de=0;de<T.length;de++){let ve=M[de],ue=T[de];ve!==null&&ue!==void 0&&ue.update(ve,q,c||o)}Te&&Te(N,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),f=null}let et=new qp;et.setAnimationLoop(Re),this.setAnimationLoop=function(N){Te=N},this.dispose=function(){}}},yb=new wt,im=new Je;im.set(-1,0,0,0,1,0,0,0,1);function vb(n,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,Iu(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,y,E,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),d(x,m),m.isMeshPhysicalMaterial&&p(x,m,w)):m.isMeshMatcapMaterial?(r(x,m),f(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),_(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,y,E):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===yn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===yn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let y=e.get(m),E=y.envMap,w=y.envMapRotation;E&&(x.envMap.value=E,x.envMapRotation.value.setFromMatrix4(yb.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(im),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,y,E){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*y,x.scale.value=E*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function d(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,y){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function f(x,m){m.matcap&&(x.matcap.value=m.matcap)}function _(x,m){let y=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bb(n,e,t,i){let s={},r={};function o(y,E){let w=E.program;i.uniformBlockBinding(y,w,s[y.id])}function a(y,E){let w=s[y.id];w===void 0&&(f(y),w=l(y),s[y.id]=w,y.addEventListener("dispose",x));let T=E.program;i.updateUBOMapping(y,T);let M=e.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let E=n.createBuffer(),w=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,w,T),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],w=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let M=0,g=w.length;M<g;M++){let S=w[M];if(Array.isArray(S))for(let L=0,R=S.length;L<R;L++)h(S[L],M,L,T);else h(S,M,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,E,w,T){if(d(y,E,w,T)===!0){let M=y.__offset,g=y.value;if(Array.isArray(g)){let S=0;for(let L=0;L<g.length;L++){let R=g[L],F=_(R,!0);u(R,y.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,y.__data)}}function u(y,E,w){typeof y=="number"||typeof y=="boolean"?E[w]=y:y.isMatrix3?(E[w]=y.elements[0],E[w+1]=y.elements[1],E[w+2]=y.elements[2],E[w+3]=0,E[w+4]=y.elements[3],E[w+5]=y.elements[4],E[w+6]=y.elements[5],E[w+7]=0,E[w+8]=y.elements[6],E[w+9]=y.elements[7],E[w+10]=y.elements[8],E[w+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-w),w):y.toArray(E,w)}function d(y,E,w,T){let M=y.value,g=E+"_"+w;if(Array.isArray(M)){T[g]===void 0&&(T[g]=[]);let S=T[g],L=!1;for(let R=0;R<M.length;R++)p(M[R],S,R)===!0&&(L=!0);return L}return p(M,T,g)}function p(y,E,w){if(E[w]===void 0)return typeof y=="number"||typeof y=="boolean"?E[w]=y:ArrayBuffer.isView(y)?E[w]=y.slice():E[w]=y.clone(),!0;{let T=E[w];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return E[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function f(y){let E=y.uniforms,w=0,T=16;for(let g=0,S=E.length;g<S;g++){let L=Array.isArray(E[g])?E[g]:[E[g]];for(let R=0,F=L.length;R<F;R++){let G=L[R],D=Array.isArray(G.value)?G.value:[G.value],z=Array.isArray(E[g])||Array.isArray(G.value),$=w;for(let V=0,ee=D.length;V<ee;V++){let Z=D[V],te=_(Z,z),Te=w%T,Re=Te%te.boundary,et=Te+Re;w+=Re,et!==0&&T-et<te.storage&&(w+=T-et),V===0&&($=w),w+=te.storage}let J=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new J((w-$)/Float32Array.BYTES_PER_ELEMENT),G.__offset=$}}let M=w%T;return M>0&&(w+=T-M),y.__size=w,y.__cache={},this}function _(y,E){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function x(y){let E=y.target;E.removeEventListener("dispose",x),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var Mb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function Sb(){return Fi===null&&(Fi=new Go(Mb,16,16,Is,ln),Fi.name="DFG_LUT",Fi.minFilter=Un,Fi.magFilter=Un,Fi.wrapS=Pi,Fi.wrapT=Pi,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var Bc=class{constructor(e={}){let{canvas:t=xp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Xn}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let _=p,x=new Set([ic,nc,tc]),m=new Set([Xn,Mi,to,hr,jl,Ql]),y=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,g=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,G=null,D=null,z=null,$=null;this._outputColorSpace=Dn;let J=0,V=0,ee=null,Z=-1,te=null,Te=new Ut,Re=new Ut,et=null,N=new ze(0),q=0,de=t.width,ve=t.height,ue=1,Le=null,Et=null,Oe=new Ut(0,0,de,ve),Qe=new Ut(0,0,de,ve),At=!1,tt=new bs,Lt=new Rl,Pt=!1,Kt=!1,Rt=new wt,qt=new P,Vt=new Ut,vn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function vt(){return ee===null?ue:1}let k=i;function bn(v,I){return t.getContext(v,I)}let Ct,Dt,ge,Yt,We,Ye,A,b,H,oe,Q,xe,ye,j,K,_e,Ie,C,Y,ae,fe,pe,Se;try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",we,!1),k===null){let I="webgl2";if(k=bn(I,v),k===null)throw bn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(v){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",we,!1),$e("WebGLRenderer: "+v.message),v}function Ge(){Ct=new Ny(k),Ct.init(),fe=new gb(k,Ct),Dt=new Sy(k,Ct,e,fe),ge=new pb(k,Ct),Dt.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),D=k.createFramebuffer(),z=k.createFramebuffer(),$=k.createFramebuffer(),Yt=new Fy(k),We=new eb,Ye=new mb(k,Ct,ge,We,Dt,fe,Yt),A=new Dy(R),b=new Og(k),pe=new by(k,b),H=new Uy(k,b,Yt,pe),oe=new By(k,H,b,pe,Yt),C=new ky(k,Dt,Ye),K=new wy(We),Q=new Qv(R,A,Ct,Dt,pe,K),xe=new vb(R,We),ye=new nb,j=new lb(Ct),Ie=new vy(R,A,ge,oe,f,l),_e=new fb(R,oe,Dt),Se=new bb(k,Yt,Dt,ge),Y=new My(k,Ct,Yt),ae=new Oy(k,Ct,Yt),Yt.programs=Q.programs,R.capabilities=Dt,R.extensions=Ct,R.properties=We,R.renderLists=ye,R.shadowMap=_e,R.state=ge,R.info=Yt}_!==Xn&&(L=new Gy(_,t.width,t.height,a,s,r));let re=new Xu(R,k);this.xr=re,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let v=Ct.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Ct.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(v){v===void 0||v===ue||(ue=v,this.setSize(de,ve,!1))},this.getSize=function(v){return v.set(de,ve)},this.setSize=function(v,I,W=!0){if(re.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}de=v,ve=I,t.width=Math.floor(v*ue),t.height=Math.floor(I*ue),W===!0&&(t.style.width=v+"px",t.style.height=I+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(de*ue,ve*ue).floor()},this.setDrawingBufferSize=function(v,I,W){de=v,ve=I,ue=W,t.width=Math.floor(v*W),t.height=Math.floor(I*W),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(_===Xn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(Te)},this.getViewport=function(v){return v.copy(Oe)},this.setViewport=function(v,I,W,O){v.isVector4?Oe.set(v.x,v.y,v.z,v.w):Oe.set(v,I,W,O),ge.viewport(Te.copy(Oe).multiplyScalar(vt()).round())},this.getScissor=function(v){return v.copy(Qe)},this.setScissor=function(v,I,W,O){v.isVector4?Qe.set(v.x,v.y,v.z,v.w):Qe.set(v,I,W,O),ge.scissor(Re.copy(Qe).multiplyScalar(vt()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(v){ge.setScissorTest(At=v)},this.setOpaqueSort=function(v){Le=v},this.setTransparentSort=function(v){Et=v},this.getClearColor=function(v){return v.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,W=!0){let O=0;if(v){let B=!1;if(ee!==null){let ce=ee.texture.format;B=x.has(ce)}if(B){let ce=ee.texture.type,be=m.has(ce),he=Ie.getClearColor(),Me=Ie.getClearAlpha(),He=he.r,Ze=he.g,ft=he.b;be?(y[0]=He,y[1]=Ze,y[2]=ft,y[3]=Me,k.clearBufferuiv(k.COLOR,0,y)):(E[0]=He,E[1]=Ze,E[2]=ft,E[3]=Me,k.clearBufferiv(k.COLOR,0,E))}else O|=k.COLOR_BUFFER_BIT}I&&(O|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(O|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&k.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),G=v},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",we,!1),L!==null&&L.dispose(),Ie.dispose(),ye.dispose(),j.dispose(),Ye.dispose(),We.dispose(),A.dispose(),oe.dispose(),H.dispose(),pe.dispose(),Se.dispose(),Q.dispose(),re.dispose(),re.removeEventListener("sessionstart",lt),re.removeEventListener("sessionend",fn),jt.stop()};function nt(v){v.preventDefault(),Au("WebGLRenderer: Context Lost."),F=!0}function De(){Au("WebGLRenderer: Context Restored."),F=!1;let v=Yt.autoReset,I=_e.enabled,W=_e.autoUpdate,O=_e.needsUpdate,B=_e.type;Ge(),Yt.autoReset=v,_e.enabled=I,_e.autoUpdate=W,_e.needsUpdate=O,_e.type=B}function we(v){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function it(v){let I=v.target;I.removeEventListener("dispose",it),U(I)}function U(v){se(v),We.remove(v)}function se(v){let I=We.get(v).programs;I!==void 0&&(I.forEach(function(W){Q.releaseProgram(W)}),(v.isShaderMaterial||v.isNodeMaterial)&&Q.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,W,O,B,ce){I===null&&(I=vn);let be=B.isMesh&&B.matrixWorld.determinantAffine()<0,he=Ee(v,I,W,O,B);ge.setMaterial(O,be);let Me=W.index,He=1;if(O.wireframe===!0){if(Me=H.getWireframeAttribute(W),Me===void 0)return;He=2}let Ze=W.drawRange,ft=W.attributes.position,Fe=Ze.start*He,ht=(Ze.start+Ze.count)*He;ce!==null&&(Fe=Math.max(Fe,ce.start*He),ht=Math.min(ht,(ce.start+ce.count)*He)),Me!==null?(Fe=Math.max(Fe,0),ht=Math.min(ht,Me.count)):ft!=null&&(Fe=Math.max(Fe,0),ht=Math.min(ht,ft.count));let Zt=ht-Fe;if(Zt<0||Zt===1/0)return;pe.setup(B,O,he,W,Me);let kt,Nt=Y;if(Me!==null&&(kt=b.get(Me),Nt=ae,Nt.setIndex(kt)),B.isMesh)O.wireframe===!0?(ge.setLineWidth(O.wireframeLinewidth*vt()),Nt.setMode(k.LINES)):Nt.setMode(k.TRIANGLES);else if(B.isLine){let Sn=O.linewidth;Sn===void 0&&(Sn=1),ge.setLineWidth(Sn*vt()),B.isLineSegments?Nt.setMode(k.LINES):B.isLineLoop?Nt.setMode(k.LINE_LOOP):Nt.setMode(k.LINE_STRIP)}else B.isPoints?Nt.setMode(k.POINTS):B.isSprite&&Nt.setMode(k.TRIANGLES);if(B.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))Nt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Sn=B._multiDrawStarts,Ne=B._multiDrawCounts,Ln=B._multiDrawCount,St=Me?b.get(Me).bytesPerElement:1,Us=We.get(O).currentProgram.getUniforms();for(let wn=0;wn<Ln;wn++)Us.setValue(k,"_gl_DrawID",wn),Nt.render(Sn[wn]/St,Ne[wn])}else if(B.isInstancedMesh)Nt.renderInstances(Fe,Zt,B.count);else if(W.isInstancedBufferGeometry){let Sn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ne=Math.min(W.instanceCount,Sn);Nt.renderInstances(Fe,Zt,Ne)}else Nt.render(Fe,Zt)};function Pe(v,I,W,O){G!==null&&v.isNodeMaterial&&G.setObject(O,v),Pt===!0&&K.setState(v,W,!1),v.transparent===!0&&v.side===ni&&v.forceSinglePass===!1?(v.side=yn,v.needsUpdate=!0,pi(v,I,O),v.side=Cs,v.needsUpdate=!0,pi(v,I,O),v.side=ni):pi(v,I,O)}this.compile=function(v,I,W=null){W===null&&(W=v),G!==null&&G.renderStart(v,I,W),M=j.get(W),M.init(I),S.push(M),W.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(M.pushLight(B),B.castShadow&&M.pushShadow(B))}),v!==W&&v.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(M.pushLight(B),B.castShadow&&M.pushShadow(B))}),M.setupLights(),G!==null&&G.updateLights(M.state.lightsArray),Kt=this.localClippingEnabled,Pt=K.init(this.clippingPlanes,Kt),Pt===!0&&K.setGlobalState(this.clippingPlanes,I),G!==null&&_e.render(M.state.shadowsArray,W,I);let O=new Set;return v.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ce=B.material;if(ce)if(Array.isArray(ce))for(let be=0;be<ce.length;be++){let he=ce[be];Pe(he,W,I,B),O.add(he)}else Pe(ce,W,I,B),O.add(ce)}),M=S.pop(),G!==null&&G.renderEnd(),O},this.compileAsync=function(v,I,W=null){let O=this.compile(v,I,W);return new Promise(B=>{function ce(){if(O.forEach(function(be){let Me=We.get(be).currentProgram;(Me===void 0||Me.isReady())&&O.delete(be)}),O.size===0){B(v);return}setTimeout(ce,10)}Ct.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Be=null;function Ce(v){Be&&Be(v)}function lt(){jt.stop()}function fn(){jt.start()}let jt=new qp;jt.setAnimationLoop(Ce),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(v){Be=v,re.setAnimationLoop(v),v===null?jt.stop():jt.start()},re.addEventListener("sessionstart",lt),re.addEventListener("sessionend",fn),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;G!==null&&G.renderStart(v,I);let W=re.enabled===!0&&re.isPresenting===!0,O=L!==null&&(ee===null||W)&&L.begin(R,ee);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(I),I=re.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,I,ee),M=j.get(v,S.length),M.init(I),M.state.textureUnits=Ye.getTextureUnits(),S.push(M),Rt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Lt.setFromArrayCamera(I):tt.setFromProjectionMatrix(Rt,ui,I.reversedDepth),Kt=this.localClippingEnabled,Pt=K.init(this.clippingPlanes,Kt),T=ye.get(v,g.length),T.init(),g.push(T),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let be=R.xr.getDepthSensingMesh();be!==null&&Yn(be,I,-1/0,R.sortObjects)}Yn(v,I,0,R.sortObjects),T.finish(),G!==null&&G.updateLights(M.state.lightsArray),R.sortObjects===!0&&T.sort(Le,Et),mt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,mt&&Ie.addToRenderList(T,v),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&K.beginShadows();let B=M.state.shadowsArray;if(_e.render(B,v,I),Pt===!0&&K.endShadows(),(O&&L.hasRenderPass())===!1){let be=T.opaque,he=T.transmissive;if(M.setupLights(),I.isArrayCamera){let Me=I.cameras;if(he.length>0)for(let He=0,Ze=Me.length;He<Ze;He++){let ft=Me[He];oi(be,he,v,ft)}mt&&Ie.render(v);for(let He=0,Ze=Me.length;He<Ze;He++){let ft=Me[He];Ft(T,v,ft,ft.viewport)}}else he.length>0&&oi(be,he,v,I),mt&&Ie.render(v),Ft(T,v,I)}ee!==null&&V===0&&(Ye.updateMultisampleRenderTarget(ee),Ye.updateRenderTargetMipmap(ee)),O&&L.end(R),v.isScene===!0&&v.onAfterRender(R,v,I),pe.resetDefaultState(),Z=-1,te=null,S.pop(),S.length>0?(M=S[S.length-1],Ye.setTextureUnits(M.state.textureUnits),Pt===!0&&K.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,G!==null&&G.renderEnd()};function Yn(v,I,W,O){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)W=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)M.pushLight(v),v.castShadow&&M.pushShadow(v);else if(v.isSprite){let be=I.isArrayCamera?Lt:tt;if(!v.frustumCulled||v.intersectsFrustum(be)){O&&Vt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Rt);let he=oe.update(v),Me=v.material;Me.visible&&T.push(v,he,Me,W,Vt.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let be=I.isArrayCamera?Lt:tt;if(!v.frustumCulled||v.intersectsFrustum(be)){let he=oe.update(v),Me=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Vt.copy(v.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Vt.copy(he.boundingSphere.center)),Vt.applyMatrix4(v.matrixWorld).applyMatrix4(Rt)),Array.isArray(Me)){let He=he.groups;for(let Ze=0,ft=He.length;Ze<ft;Ze++){let Fe=He[Ze],ht=Me[Fe.materialIndex];ht&&ht.visible&&T.push(v,he,ht,W,Vt.z,Fe,I)}}else Me.visible&&T.push(v,he,Me,W,Vt.z,null,I)}}}let ce=v.children;for(let be=0,he=ce.length;be<he;be++)Yn(ce[be],I,W,O)}function Ft(v,I,W,O){let{opaque:B,transmissive:ce,transparent:be}=v;M.setupLightsView(W),Pt===!0&&K.setGlobalState(R.clippingPlanes,W),O&&ge.viewport(Te.copy(O)),B.length>0&&In(B,I,W),ce.length>0&&In(ce,I,W),be.length>0&&In(be,I,W),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function oi(v,I,W,O){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[O.id]===void 0){let Fe=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[O.id]=new Qt(1,1,{generateMipmaps:!0,type:Fe?ln:Xn,minFilter:cr,samples:Math.max(4,Dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let ce=M.state.transmissionRenderTarget[O.id],be=O.viewport||Te;ce.setSize(be.z*R.transmissionResolutionScale,be.w*R.transmissionResolutionScale);let he=R.getRenderTarget(),Me=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(ce),R.getClearColor(N),q=R.getClearAlpha(),q<1&&R.setClearColor(16777215,.5),R.clear(),mt&&Ie.render(W);let Ze=R.toneMapping;R.toneMapping=Ui;let ft=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),M.setupLightsView(O),Pt===!0&&K.setGlobalState(R.clippingPlanes,O),In(v,W,O),Ye.updateMultisampleRenderTarget(ce),Ye.updateRenderTargetMipmap(ce),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let ht=0,Zt=I.length;ht<Zt;ht++){let kt=I[ht],{object:Nt,geometry:Sn,material:Ne,group:Ln}=kt;if(Ne.side===ni&&Nt.layers.test(O.layers)){let St=Ne.side;Ne.side=yn,Ne.needsUpdate=!0,Mn(Nt,W,O,Sn,Ne,Ln),Ne.side=St,Ne.needsUpdate=!0,Fe=!0}}Fe===!0&&(Ye.updateMultisampleRenderTarget(ce),Ye.updateRenderTargetMipmap(ce))}R.setRenderTarget(he,Me,He),R.setClearColor(N,q),ft!==void 0&&(O.viewport=ft),R.toneMapping=Ze}function In(v,I,W){let O=I.isScene===!0?I.overrideMaterial:null;for(let B=0,ce=v.length;B<ce;B++){let be=v[B],{object:he,geometry:Me,group:He}=be,Ze=be.material;Ze.allowOverride===!0&&O!==null&&(Ze=O),he.layers.test(W.layers)&&Mn(he,I,W,Me,Ze,He)}}function Mn(v,I,W,O,B,ce){G!==null&&B.isNodeMaterial&&G.setObject(v,B),v.onBeforeRender(R,I,W,O,B,ce),v.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),B.onBeforeRender(R,I,W,O,v,ce),B.transparent===!0&&B.side===ni&&B.forceSinglePass===!1?(B.side=yn,B.needsUpdate=!0,R.renderBufferDirect(W,I,O,B,v,ce),B.side=Cs,B.needsUpdate=!0,R.renderBufferDirect(W,I,O,B,v,ce),B.side=ni):R.renderBufferDirect(W,I,O,B,v,ce),v.onAfterRender(R,I,W,O,B,ce)}function Xi(v){let I=0;for(let W of v)W.texture!==null&&I++;return I}function pi(v,I,W){I.isScene!==!0&&(I=vn);let O=We.get(v),B=M.state.lights,ce=M.state.shadowsArray,be=B.state.version,he=Q.getParameters(v,B.state,ce,I,W,M.state.lightProbeGridArray),Me=Q.getProgramCacheKey(he),He=O.programs;O.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let Ze=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;O.envMap=A.get(v.envMap||O.environment,Ze),O.envMapRotation=O.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,He===void 0&&(v.addEventListener("dispose",it),He=new Map,O.programs=He,O.programVariants=new Map);let ft=He.get(Me);if(ft!==void 0){if(O.currentProgram===ft&&O.lightsStateVersion===be)return xo(v,he),ft}else he.uniforms=Q.getUniforms(v),G!==null&&v.isNodeMaterial&&G.build(v,W,he),v.onBeforeCompile(he,R),ft=Q.acquireProgram(he,Me),He.set(Me,ft),O.uniforms=he.uniforms;let Fe=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Fe.clippingPlanes=K.uniform),xo(v,he),O.needsLights=ct(v),O.lightsStateVersion=be,O.needsLights&&(Fe.ambientLightColor.value=B.state.ambient,Fe.sunLights.value=B.state.sun,Fe.sunLightShadows.value=B.state.sunShadow,Fe.directionalLights.value=B.state.directional,Fe.directionalLightShadows.value=B.state.directionalShadow,Fe.spotLights.value=B.state.spot,Fe.spotLightShadows.value=B.state.spotShadow,Fe.rectAreaLights.value=B.state.rectArea,Fe.ltc_1.value=B.state.rectAreaLTC1,Fe.ltc_2.value=B.state.rectAreaLTC2,Fe.pointLights.value=B.state.point,Fe.pointLightShadows.value=B.state.pointShadow,Fe.hemisphereLights.value=B.state.hemi,Fe.sunShadowMatrix.value=B.state.sunShadowMatrix,Fe.sunShadowCascade.value=B.state.sunShadowCascade,Fe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Fe.spotLightMatrix.value=B.state.spotLightMatrix,Fe.spotLightMap.value=B.state.spotLightMap,Fe.pointShadowMatrix.value=B.state.pointShadowMatrix),O.numLightProbeGrids=Xi(M.state.lightProbeGridArray),O.currentProgram=ft,O.uniformsList=null,ft}function go(v,I,W,O,B){let ce=We.get(v),be=ce.currentProgram.id+","+O+","+B,he=ce.programVariants.get(be);return he===void 0?(he=pi(v,I,W),ce.programVariants.set(be,he)):(ce.currentProgram=he,ce.uniformsList=null,ce.outputColorSpace=O,ce.toneMapping=B),he}function ls(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=io.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function xo(v,I){let W=We.get(v);W.outputColorSpace=I.outputColorSpace,W.batching=I.batching,W.batchingColor=I.batchingColor,W.instancing=I.instancing,W.instancingColor=I.instancingColor,W.instancingMorph=I.instancingMorph,W.skinning=I.skinning,W.morphTargets=I.morphTargets,W.morphNormals=I.morphNormals,W.morphColors=I.morphColors,W.morphTargetsCount=I.morphTargetsCount,W.numClippingPlanes=I.numClippingPlanes,W.numIntersection=I.numClipIntersection,W.vertexAlphas=I.vertexAlphas,W.vertexTangents=I.vertexTangents,W.toneMapping=I.toneMapping}function Ee(v,I,W,O,B){I.isScene!==!0&&(I=vn),Ye.resetTextureUnits();let ce=I.fog,be=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,he=ee===null?R.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ut.workingColorSpace,Me=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,He=A.get(O.envMap||be,Me),Ze=O.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ft=!!W.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Fe=!!W.morphAttributes.position,ht=!!W.morphAttributes.normal,Zt=!!W.morphAttributes.color,kt=Ui;O.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(kt=R.toneMapping);let Nt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Sn=Nt!==void 0?Nt.length:0,Ne=We.get(O),Ln=M.state.lights;if(Pt===!0&&(Kt===!0||v!==te)){let zt=v===te&&O.id===Z;K.setState(O,v,zt)}let St=!1,Us=!1;O.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Ln.state.version||B.isBatchedMesh&&Ne.batching===!1||!B.isBatchedMesh&&Ne.batching===!0||B.isBatchedMesh&&Ne.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Ne.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Ne.instancing===!1||!B.isInstancedMesh&&Ne.instancing===!0||B.isSkinnedMesh&&Ne.skinning===!1||!B.isSkinnedMesh&&Ne.skinning===!0||B.isInstancedMesh&&Ne.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ne.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ne.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ne.instancingMorph===!1&&B.morphTexture!==null||Ne.envMap!==He||O.fog===!0&&Ne.fog!==ce||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==K.numPlanes||Ne.numIntersection!==K.numIntersection)||Ne.vertexAlphas!==Ze||Ne.vertexTangents!==ft||Ne.morphTargets!==Fe||Ne.morphNormals!==ht||Ne.morphColors!==Zt||Ne.morphTargetsCount!==Sn||Ne.numLightProbeGrids!==Xi(M.state.lightProbeGridArray)?St=!0:(Ne.outputColorSpace!==he||Ne.toneMapping!==kt)&&(Us=!0):(St=!0,Ne.__version=O.version);let wn=Ne.currentProgram;(St===!0||Us===!0)&&(wn=Us===!0?go(O,I,B,he,kt):pi(O,I,B),G&&O.isNodeMaterial&&G.onUpdateProgram(O,wn,Ne));let Oa=!1,cs=!1,Os=!1,yt=wn.getUniforms(),pn=Ne.uniforms;if(ge.useProgram(wn.program)&&(Oa=!0,cs=!0,Os=!0),O.id!==Z&&(Z=O.id,cs=!0),Oa||te!==v){ge.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),yt.setValue(k,"projectionMatrix",v.projectionMatrix),yt.setValue(k,"viewMatrix",v.matrixWorldInverse);let rn=yt.map.cameraPosition;rn!==void 0&&rn.setValue(k,qt.setFromMatrixPosition(v.matrixWorld)),Dt.logarithmicDepthBuffer&&yt.setValue(k,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&yt.setValue(k,"isOrthographic",v.isOrthographicCamera===!0),te!==v&&(te=v,cs=!0,Os=!0)}if(Ne.needsLights&&(Ln.state.sunShadowMap.length>0&&yt.setValue(k,"sunShadowMap",Ln.state.sunShadowMap,Ye),Ln.state.directionalShadowMap.length>0&&yt.setValue(k,"directionalShadowMap",Ln.state.directionalShadowMap,Ye),Ln.state.spotShadowMap.length>0&&yt.setValue(k,"spotShadowMap",Ln.state.spotShadowMap,Ye),Ln.state.pointShadowMap.length>0&&yt.setValue(k,"pointShadowMap",Ln.state.pointShadowMap,Ye)),B.isSkinnedMesh){yt.setOptional(k,B,"bindMatrix"),yt.setOptional(k,B,"bindMatrixInverse");let zt=B.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),yt.setValue(k,"boneTexture",zt.boneTexture,Ye))}B.isBatchedMesh&&(yt.setOptional(k,B,"batchingTexture"),yt.setValue(k,"batchingTexture",B._matricesTexture,Ye),yt.setOptional(k,B,"batchingIdTexture"),yt.setValue(k,"batchingIdTexture",B._indirectTexture,Ye),yt.setOptional(k,B,"batchingColorTexture"),B._colorsTexture!==null&&yt.setValue(k,"batchingColorTexture",B._colorsTexture,Ye));let mi=W.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&C.update(B,W,wn),(cs||Ne.receiveShadow!==B.receiveShadow)&&(Ne.receiveShadow=B.receiveShadow,yt.setValue(k,"receiveShadow",B.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(pn.envMapIntensity.value=I.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=Sb()),cs){if(yt.setValue(k,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&Xe(pn,Os),ce&&O.fog===!0&&xe.refreshFogUniforms(pn,ce),xe.refreshMaterialUniforms(pn,O,ue,ve,M.state.transmissionRenderTarget[v.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let zt=w,rn=0;for(let Ei of M.state.lightProbeGridArray)Ei.texture!==null&&(zt.textures[rn]=Ei.texture,zt.min[rn]=Ei.boundingBox.min,zt.max[rn]=Ei.boundingBox.max,zt.resolution[rn]=Ei.resolution,zt.intensity[rn]=Ei.intensity,rn++);for(let Ei in zt)zt[Ei].length=rn;pn.probesSH.value=zt.textures,pn.probesMin.value=zt.min,pn.probesMax.value=zt.max,pn.probesResolution.value=zt.resolution,pn.probesIntensity.value=zt.intensity}io.upload(k,ls(Ne),pn,Ye)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(io.upload(k,ls(Ne),pn,Ye),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&yt.setValue(k,"center",B.center),yt.setValue(k,"modelViewMatrix",B.modelViewMatrix),yt.setValue(k,"normalMatrix",B.normalMatrix),yt.setValue(k,"modelMatrix",B.matrixWorld),O.uniformsGroups!==void 0){let zt=O.uniformsGroups;for(let rn=0,Ei=zt.length;rn<Ei;rn++){let ud=zt[rn];Se.update(ud,wn),Se.bind(ud,wn)}}return wn}function Xe(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function ct(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(v,I,W){let O=We.get(v);O.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),We.get(v.texture).__webglTexture=I,We.get(v.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:W,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let W=We.get(v);W.__webglFramebuffer=I,W.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,W=0){ee=v,J=I,V=W;let O=null,B=!1,ce=!1;if(v){let he=We.get(v);if(he.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(k.FRAMEBUFFER,he.__webglFramebuffer),Te.copy(v.viewport),Re.copy(v.scissor),et=v.scissorTest,ge.viewport(Te),ge.scissor(Re),ge.setScissorTest(et),Z=-1;return}else if(he.__webglFramebuffer===void 0)Ye.setupRenderTarget(v);else if(he.__hasExternalTextures)Ye.rebindTextures(v,We.get(v.texture).__webglTexture,We.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ze=v.depthTexture;if(he.__boundDepthTexture!==Ze){if(Ze!==null&&We.has(Ze)&&(v.width!==Ze.image.width||v.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(v)}}let Me=v.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ce=!0);let He=We.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(He[I])?O=He[I][W]:O=He[I],B=!0):v.samples>0&&Ye.useMultisampledRTT(v)===!1?O=We.get(v).__webglMultisampledFramebuffer:Array.isArray(He)?O=He[W]:O=He,Te.copy(v.viewport),Re.copy(v.scissor),et=v.scissorTest}else Te.copy(Oe).multiplyScalar(ue).round(),Re.copy(Qe).multiplyScalar(ue).round(),et=At;if(W!==0&&(O=D),ge.bindFramebuffer(k.FRAMEBUFFER,O)&&ge.drawBuffers(v,O),ge.viewport(Te),ge.scissor(Re),ge.setScissorTest(et),B){let he=We.get(v.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+I,he.__webglTexture,W)}else if(ce){let he=I;for(let Me=0;Me<v.textures.length;Me++){let He=We.get(v.textures[Me]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Me,He.__webglTexture,W,he)}}else if(v!==null&&W!==0){let he=We.get(v.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,he.__webglTexture,W)}Z=-1};function gt(v){let I=We.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=Dt.textureFormatReadable(v.format),I.__typeReadable=Dt.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,W,O,B,ce,be,he=0){if(!(v&&v.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=We.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&be!==void 0&&(Me=Me[be]),Array.isArray(Me)&&(Me=Me[0]),Me){let He=ge.getBoundFramebuffer(k.READ_FRAMEBUFFER);ge.bindFramebuffer(k.READ_FRAMEBUFFER,Me);try{let Ze=v.textures[he],ft=Ze.format,Fe=Ze.type;v.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+he);let ht=gt(Ze);if(ht.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-O&&W>=0&&W<=v.height-B&&k.readPixels(I,W,O,B,fe.convert(ft),fe.convert(Fe),ce)}finally{ge.bindFramebuffer(k.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(v,I,W,O,B,ce,be,he=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=We.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&be!==void 0&&(Me=Me[be]),Array.isArray(Me)&&(Me=Me[0]),Me)if(I>=0&&I<=v.width-O&&W>=0&&W<=v.height-B){let He=ge.getBoundFramebuffer(k.READ_FRAMEBUFFER);ge.bindFramebuffer(k.READ_FRAMEBUFFER,Me);let Ze=v.textures[he],ft=Ze.format,Fe=Ze.type;v.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+he);let ht=gt(Ze);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Zt),k.bufferData(k.PIXEL_PACK_BUFFER,ce.byteLength,k.STREAM_READ),k.readPixels(I,W,O,B,fe.convert(ft),fe.convert(Fe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(k.READ_FRAMEBUFFER,He);let kt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await yp(k,kt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Zt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ce),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Zt),k.deleteSync(kt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,W=0){let O=Math.pow(2,-W),B=Math.floor(v.image.width*O),ce=Math.floor(v.image.height*O),be=I!==null?I.x:0,he=I!==null?I.y:0;Ye.setTexture2D(v,0),ge.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,W,0,0,be,he,B,ce),ge.unbindTexture()},this.copyTextureToTexture=function(v,I,W=null,O=null,B=0,ce=0){let be,he,Me,He,Ze,ft,Fe,ht,Zt,kt=v.isCompressedTexture?v.mipmaps[ce]:v.image;if(W!==null)be=W.max.x-W.min.x,he=W.max.y-W.min.y,Me=W.isBox3?W.max.z-W.min.z:1,He=W.min.x,Ze=W.min.y,ft=W.isBox3?W.min.z:0;else{let yt=Math.pow(2,-B);be=Math.floor(v.width*yt),he=Math.floor(v.height*yt),v.isDataArrayTexture?Me=kt.depth:v.isData3DTexture?Me=Math.floor(kt.depth*yt):Me=1,He=0,Ze=0,ft=0}O!==null?(Fe=O.x,ht=O.y,Zt=O.z):(Fe=0,ht=0,Zt=0);let Nt=fe.convert(I.format),Sn=fe.convert(I.type),Ne;I.isData3DTexture?(Ye.setTexture3D(I,0),Ne=k.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ye.setTexture2DArray(I,0),Ne=k.TEXTURE_2D_ARRAY):(Ye.setTexture2D(I,0),Ne=k.TEXTURE_2D),ge.activeTexture(k.TEXTURE0),ge.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,I.flipY),ge.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ge.pixelStorei(k.UNPACK_ALIGNMENT,I.unpackAlignment);let Ln=ge.getParameter(k.UNPACK_ROW_LENGTH),St=ge.getParameter(k.UNPACK_IMAGE_HEIGHT),Us=ge.getParameter(k.UNPACK_SKIP_PIXELS),wn=ge.getParameter(k.UNPACK_SKIP_ROWS),Oa=ge.getParameter(k.UNPACK_SKIP_IMAGES);ge.pixelStorei(k.UNPACK_ROW_LENGTH,kt.width),ge.pixelStorei(k.UNPACK_IMAGE_HEIGHT,kt.height),ge.pixelStorei(k.UNPACK_SKIP_PIXELS,He),ge.pixelStorei(k.UNPACK_SKIP_ROWS,Ze),ge.pixelStorei(k.UNPACK_SKIP_IMAGES,ft);let cs=v.isDataArrayTexture||v.isData3DTexture,Os=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let yt=We.get(v),pn=We.get(I),mi=We.get(yt.__renderTarget),zt=We.get(pn.__renderTarget);ge.bindFramebuffer(k.READ_FRAMEBUFFER,mi.__webglFramebuffer),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let rn=0;rn<Me;rn++)cs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,We.get(v).__webglTexture,B,ft+rn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,We.get(I).__webglTexture,ce,Zt+rn)),k.blitFramebuffer(He,Ze,He+be,Ze+he,Fe,ht,Fe+be,ht+he,k.DEPTH_BUFFER_BIT,k.NEAREST);ge.bindFramebuffer(k.READ_FRAMEBUFFER,null),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(B!==0||v.isRenderTargetTexture||We.has(v)){let yt=We.get(v),pn=We.get(I);ge.bindFramebuffer(k.READ_FRAMEBUFFER,z),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,$);for(let mi=0;mi<Me;mi++)cs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,yt.__webglTexture,B,ft+mi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,yt.__webglTexture,B),Os?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,pn.__webglTexture,ce,Zt+mi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pn.__webglTexture,ce),B!==0?k.blitFramebuffer(He,Ze,He+be,Ze+he,Fe,ht,Fe+be,ht+he,k.COLOR_BUFFER_BIT,k.NEAREST):Os?k.copyTexSubImage3D(Ne,ce,Fe,ht,Zt+mi,He,Ze,be,he):k.copyTexSubImage2D(Ne,ce,Fe,ht,He,Ze,be,he);ge.bindFramebuffer(k.READ_FRAMEBUFFER,null),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Os?v.isDataTexture||v.isData3DTexture?k.texSubImage3D(Ne,ce,Fe,ht,Zt,be,he,Me,Nt,Sn,kt.data):I.isCompressedArrayTexture?k.compressedTexSubImage3D(Ne,ce,Fe,ht,Zt,kt.width,kt.height,Me,Nt,kt.data):k.texSubImage3D(Ne,ce,Fe,ht,Zt,be,he,Me,Nt,Sn,kt):v.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ce,Fe,ht,be,he,Nt,Sn,kt.data):v.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ce,Fe,ht,kt.width,kt.height,Nt,kt.data):k.texSubImage2D(k.TEXTURE_2D,ce,Fe,ht,be,he,Nt,Sn,kt);ge.pixelStorei(k.UNPACK_ROW_LENGTH,Ln),ge.pixelStorei(k.UNPACK_IMAGE_HEIGHT,St),ge.pixelStorei(k.UNPACK_SKIP_PIXELS,Us),ge.pixelStorei(k.UNPACK_SKIP_ROWS,wn),ge.pixelStorei(k.UNPACK_SKIP_IMAGES,Oa),ce===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&k.generateMipmap(Ne),ge.unbindTexture()},this.initRenderTarget=function(v){We.get(v).__webglFramebuffer===void 0&&Ye.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ye.setTextureCube(v,0):v.isData3DTexture?Ye.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ye.setTexture2DArray(v,0):Ye.setTexture2D(v,0),ge.unbindTexture()},this.resetState=function(){J=0,V=0,ee=null,ge.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var sm={type:"change"},qu={type:"start"},om={type:"end"},Hc=new Qs,rm=new jn,wb=Math.cos(70*Nc.DEG2RAD),un=new P,$n=2*Math.PI,Tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$u=1e-6,Vc=class extends ra{constructor(e,t=null){super(e,t),this.state=Tt.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:As.ROTATE,MIDDLE:As.DOLLY,RIGHT:As.PAN},this.touches={ONE:Rs.ROTATE,TWO:Rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Qn,this._lastTargetPosition=new P,this._quat=new Qn().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new jr,this._sphericalDelta=new jr,this._scale=1,this._panOffset=new P,this._rotateStart=new me,this._rotateEnd=new me,this._rotateDelta=new me,this._panStart=new me,this._panEnd=new me,this._panDelta=new me,this._dollyStart=new me,this._dollyEnd=new me,this._dollyDelta=new me,this._dollyDirection=new P,this._mouse=new me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Eb.bind(this),this._onPointerDown=Tb.bind(this),this._onPointerUp=Ab.bind(this),this._onContextMenu=Nb.bind(this),this._onMouseWheel=Pb.bind(this),this._onKeyDown=Ib.bind(this),this._onTouchStart=Lb.bind(this),this._onTouchMove=Db.bind(this),this._onMouseDown=Rb.bind(this),this._onMouseMove=Cb.bind(this),this._interceptControlDown=Ub.bind(this),this._interceptControlUp=Ob.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Tt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(sm),this.update(),this.state=Tt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;un.copy(t).sub(this.target),un.applyQuaternion(this._quat),this._spherical.setFromVector3(un),this.autoRotate&&this.state===Tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=$n:i>Math.PI&&(i-=$n),s<-Math.PI?s+=$n:s>Math.PI&&(s-=$n),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(un.setFromSpherical(this._spherical),un.applyQuaternion(this._quatInverse),t.copy(this.target).add(un),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=un.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=un.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Hc.origin.copy(this.object.position),Hc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hc.direction))<wb?this.object.lookAt(this.target):(rm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hc.intersectPlane(rm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>$u||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$u||this._lastTargetPosition.distanceToSquared(this.target)>$u?(this.dispatchEvent(sm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?$n/60*this.autoRotateSpeed*e:$n/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){un.setFromMatrixColumn(t,0),un.multiplyScalar(-e),this._panOffset.add(un)}_panUp(e,t){this.screenSpacePanning===!0?un.setFromMatrixColumn(t,1):(un.setFromMatrixColumn(t,0),un.crossVectors(this.object.up,un)),un.multiplyScalar(e),this._panOffset.add(un)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;un.copy(s).sub(this.target);let r=un.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($n*this._rotateDelta.x/t.clientHeight),this._rotateUp($n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($n*this._rotateDelta.x/t.clientHeight),this._rotateUp($n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new me,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Tb(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Eb(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Ab(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(om),this.state=Tt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Rb(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case As.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Tt.DOLLY;break;case As.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Tt.ROTATE}break;case As.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Tt.PAN}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(qu)}function Cb(n){switch(this.state){case Tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Pb(n){this.enabled===!1||this.enableZoom===!1||this.state!==Tt.NONE||(n.preventDefault(),this.dispatchEvent(qu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(om))}function Ib(n){this.enabled!==!1&&this._handleKeyDown(n)}function Lb(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Rs.ROTATE:if(this.enableRotate===!1){this.state=Tt.NONE;break}this._handleTouchStartRotate(n),this.state=Tt.TOUCH_ROTATE;break;case Rs.PAN:if(this.enablePan===!1){this.state=Tt.NONE;break}this._handleTouchStartPan(n),this.state=Tt.TOUCH_PAN;break;default:this.state=Tt.NONE}break;case 2:switch(this.touches.TWO){case Rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Tt.TOUCH_DOLLY_PAN;break;case Rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Tt.TOUCH_DOLLY_ROTATE;break;default:this.state=Tt.NONE}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(qu)}function Db(n){switch(this._trackPointer(n),this.state){case Tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Tt.NONE}}function Nb(n){this.enabled!==!1&&n.preventDefault()}function Ub(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ob(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Wc=class extends Qi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Rn;e.deleteAttribute("uv");let t=new _n({side:yn}),i=new _n,s=new Ni(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ke(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ho(e,i,6),a=new mn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Ke(e,ao(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ke(e,ao(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ke(e,ao(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Ke(e,ao(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Ke(e,ao(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new Ke(e,ao(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ao(n){return new Qo({color:0,emissive:16777215,emissiveIntensity:n})}var lo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ii=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Fb=new sr(-1,1,1,-1,0,1),Yu=class extends gn{constructor(){super(),this.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xt([0,2,0,0,2,0],2))}},kb=new Yu,Ls=class{constructor(e){this._mesh=new Ke(kb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Fb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Xc=class extends ii{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof xn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=os.clone(e.uniforms),this.material=new xn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ls(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Aa=class extends ii{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},$c=class extends ii{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var qc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new me);this._width=i.width,this._height=i.height,t=new Qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ln}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xc(lo),this.copyPass.material.blending=is,this.timer=new ia}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Aa!==void 0&&(o instanceof Aa?i=!0:o instanceof $c&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ra=class extends ii{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ze}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var am={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var co=class n extends ii{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Qt(r,o,{type:ln,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Qt(r,o,{type:ln,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Qt(r,o,{type:ln,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=am;this.highPassUniforms=os.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new me(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=os.clone(lo.uniforms),this.blendMaterial=new xn({uniforms:this.copyUniforms,vertexShader:lo.vertexShader,fragmentShader:lo.fragmentShader,premultipliedAlpha:!0,blending:or,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ze,this._oldClearAlpha=1,this._basic=new Fn,this._fsQuad=new Ls(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new me(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new xn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new xn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};co.BlurDirectionX=new me(1,0);co.BlurDirectionY=new me(0,1);var Ca={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Yc=class extends ii{constructor(){super(),this.isOutputPass=!0,this.uniforms=os.clone(Ca.uniforms),this.material=new Zr({name:Ca.name,uniforms:this.uniforms,vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader}),this._fsQuad=new Ls(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===aa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===la?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ca?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===lr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ua?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===da?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ha&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Bb={},Zc=1,Xt=()=>(Zc=Zc*16807%2147483647,Zc/2147483647),Ot=(n,e)=>n+Xt()*(e-n),Ds=(n,e=1)=>`rgba(${n>>16},${n>>8&255},${n&255},${e})`,Pa=(n,e)=>[16,8,0].reduce((t,i)=>t|Math.max(0,Math.min(255,(n>>i&255)*e))<<i,0);function sn(n,e,t,{color:i=!0}={}){let s=document.createElement("canvas");s.width=n,s.height=e,Zc=7,t(s.getContext("2d"),n,e);let r=new Wo(s);return r.wrapS=r.wrapT=zr,r.anisotropy=8,i&&(r.colorSpace=Dn),r}var ho=(n,e,t,i,s,r=2)=>{for(let o=0;o<i;o++)n.fillStyle=Xt()<.5?`rgba(0,0,0,${s*Xt()})`:`rgba(255,255,255,${s*Xt()})`,n.fillRect(Xt()*e,Xt()*t,Ot(1,r),Ot(1,r))};function lm(n,e,t,i,s,r){n.save(),n.beginPath(),n.rect(e,t,i,s),n.clip(),n.fillStyle=Ds(r),n.fillRect(e,t,i,s);for(let o=0;o<s*.9;o++){let a=t+Xt()*s,l=Ot(-5,5);n.strokeStyle=Ds(Pa(r,Ot(.62,1.22)),Ot(.06,.3)),n.lineWidth=Ot(.5,2.4),n.beginPath(),n.moveTo(e,a),n.bezierCurveTo(e+i*.3,a+l,e+i*.7,a-l,e+i,a+Ot(-3,3)),n.stroke()}if(Xt()<.55){let o=e+Ot(.15,.85)*i,a=t+Ot(.3,.7)*s;for(let l=Math.min(s*.24,17);l>1;l-=2.2)n.strokeStyle=Ds(Pa(r,.5),.35),n.beginPath(),n.ellipse(o,a,l*1.8,l,.1,0,7),n.stroke()}n.restore()}var zb={floor:()=>sn(1024,1024,(n,e,t)=>{let s=t/6;for(let r=0;r<6;r++){let o=Ot(.25,.75)*e;for(let[a,l]of[[0,o],[o,e-o]])lm(n,a,r*s,l,s,Pa(8806463,Ot(.78,1.12)));n.fillStyle="rgba(20,10,4,.75)",n.fillRect(0,r*s,e,3),n.fillRect(o,r*s,3,s),n.fillStyle="rgba(255,230,190,.12)",n.fillRect(0,r*s+3,e,2);for(let a of[o-12,o+14])for(let l of[.2,.8])n.fillStyle="rgba(25,15,8,.8)",n.beginPath(),n.arc(a,(r+l)*s,3,0,7),n.fill()}ho(n,e,t,5e3,.08)}),wood:n=>sn(1024,512,(e,t,i)=>{for(let r=0;r<3;r++)lm(e,0,r*i/3,t,i/3,Pa(n,Ot(.9,1.08))),e.fillStyle="rgba(30,15,5,.35)",e.fillRect(0,r*i/3,t,1.5)}),plaster:n=>sn(512,512,(e,t,i)=>{e.fillStyle=Ds(n),e.fillRect(0,0,t,i);for(let s=0;s<240;s++){let r=Xt()*t,o=Xt()*i,a=Ot(16,80),l=e.createRadialGradient(r,o,0,r,o,a),c=Pa(n,Ot(.84,1.14));l.addColorStop(0,Ds(c,.16)),l.addColorStop(1,Ds(c,0));for(let h of[-t,0,t])for(let u of[-i,0,i])e.setTransform(1,0,0,1,h,u),e.fillStyle=l,e.fillRect(r-a,o-a,a*2,a*2)}e.setTransform(1,0,0,1,0,0),ho(e,t,i,14e3,.1,2.5)}),metal:()=>sn(512,512,(n,e,t)=>{n.fillStyle="#e8e8e8",n.fillRect(0,0,e,t);for(let i=0;i<2600;i++)n.fillStyle=`rgba(${Xt()<.5?"0,0,0":"255,255,255"},${Ot(.02,.1)})`,n.fillRect(Ot(-100,e),Xt()*t,Ot(60,420),1)}),rubber:n=>sn(512,512,(e,t,i)=>{e.fillStyle=Ds(n),e.fillRect(0,0,t,i),ho(e,t,i,16e3,.16),e.strokeStyle="rgba(235,245,250,.3)",e.lineWidth=1.6;for(let s=0;s<=4;s++)e.beginPath(),e.moveTo(s*t/4,0),e.lineTo(s*t/4,i),e.moveTo(0,s*i/4),e.lineTo(t,s*i/4),e.stroke()}),card:()=>sn(256,256,(n,e,t)=>{n.fillStyle="#b98e5b",n.fillRect(0,0,e,t);for(let i=0;i<t;i+=5)n.fillStyle=`rgba(80,50,20,${Ot(.04,.14)})`,n.fillRect(0,i,e,2);ho(n,e,t,3e3,.12)}),board:n=>{let e=n==="moss"||n==="slate"?244:305,t=4,i={moss:2059061,slate:1513498,slatepro:2829355,flint:1316377,basalt:14672612,basaltpro:855569,veil:15724782,anvil:1184016}[n],s=i>8421504;return sn(244*t,e*t,r=>{r.scale(t,t),r.fillStyle=Ds(i),r.fillRect(0,0,244,e);let o=(a,l,c)=>{r.strokeStyle=a,r.lineWidth=l,r.beginPath(),c.forEach(([h,u],d)=>d?r.lineTo(h,u):r.moveTo(h,u)),r.stroke()};if(n==="slate")for(let a=0;a<15;a++){r.strokeStyle=`rgba(190,198,204,${.16+a%3*.09})`,r.lineWidth=.7,r.beginPath();for(let l=0;l<=244;l+=6)r.lineTo(l,130+a*9+Math.sin(l/26+a*.32)*(8+a)+Math.sin(l/11+a)*2);r.stroke()}if(n==="slatepro"){r.fillStyle="#a58d63";for(let a of[[[0,170],[70,170],[110,215],[40,244],[0,230]],[[150,250],[244,215],[244,270],[190,290]],[[60,270],[120,252],[150,305],[70,305]]])r.beginPath(),a.forEach(([l,c],h)=>h?r.lineTo(l,c):r.moveTo(l,c)),r.fill();r.fillStyle="rgba(0,0,0,.35)";for(let a=0;a<9;a++)r.fillRect(176+a*7,258,3,18)}if(n==="flint"&&(r.fillStyle="#4a5157",r.beginPath(),r.moveTo(120,305),r.lineTo(190,160),r.lineTo(214,160),r.lineTo(144,305),r.fill(),o("#27b7ac",2,[[150,305],[220,160]])),n==="basaltpro")for(let a=0;a<13;a++)o(`rgba(150,165,190,${.1+a%4*.05})`,1.1,[[212,208],[212+Math.cos(2+a*.17)*330,208+Math.sin(2+a*.17)*330]]);if(n==="basalt")for(let a=0;a<6;a++)o("rgba(120,130,138,.4)",.6,[[20+a*5,305],[20+a*5,240-a*5],[80+a*5,180-a*5]]);if(n!=="veil"){let a={moss:"rgba(120,190,110,.7)",anvil:"rgba(190,120,60,.75)"}[n]||(s?"rgba(170,178,184,.7)":"rgba(95,104,112,.5)");for(let l=0;l<(n==="moss"||n==="anvil"?150:90);l++){let c=Math.round(Xt()*48)*5,h=Math.round(Xt()*(e/5))*5,u=[[c,h]];for(let d=0;d<4;d++){let p=Math.floor(Xt()*8)*(Math.PI/4),f=Ot(4,24);c+=Math.cos(p)*f,h+=Math.sin(p)*f,u.push([c,h])}o(a,Ot(.35,.9),u),r.fillStyle="#c8b26a",r.beginPath(),r.arc(c,h,.8,0,7),r.fill()}for(let l=0;l<170;l++){let c=Xt()*240,h=Xt()*e,u=Ot(1.4,3.6),d=Xt()<.5;r.fillStyle=Xt()<.5?"#1b1f22":"#b59b6c",r.fillRect(c,h,d?1.4:u,d?u:1.4),r.fillStyle="#d9dddf",r.fillRect(c,h,d?1.4:.6,d?.6:1.4)}}r.strokeStyle=r.fillStyle=s?"rgba(40,48,54,.75)":"rgba(240,245,245,.8)",r.lineWidth=.5,r.font="600 4.4px monospace";for(let[a,l,c,h]of[[84,124,20,9],[168,262,30,8],[20,232,26,14]])r.strokeRect(a,l,c,h);for(let[a,l,c]of[["CPU_FAN",160,11],["DIMM",184,166],["PCIE_1",100,178],["M2_1",26,149],["CMOS",44,229]])r.fillText(a,l,c);n==="moss"&&(r.font="700 5px monospace",r.fillText("MADE FOR WORK  REV A02",120,236)),n==="flint"&&(r.fillStyle="#27b7ac",r.font="700 9px sans-serif",r.fillText("flint",60,262))})},fins:()=>sn(256,256,(n,e)=>{n.fillStyle="#14171a",n.fillRect(0,0,e,e);for(let t=0;t<8;t++){n.fillStyle="#3d444a",n.fillRect(0,t*32,e,5),n.strokeStyle="#6d777f",n.lineWidth=2,n.beginPath();for(let i=0;i<=e;i+=8)n.lineTo(i,t*32+(i/8%2?30:7));n.stroke()}}),rainbow:()=>sn(256,4,(n,e,t)=>{for(let i=0;i<e;i++)n.fillStyle=`hsl(${i/e*360},100%,55%)`,n.fillRect(i,0,1,t)}),comet:()=>sn(256,4,(n,e,t)=>{let i=n.createLinearGradient(0,0,e,0);i.addColorStop(0,"#060606"),i.addColorStop(.55,"#0c0c0c"),i.addColorStop(.95,"#fff"),i.addColorStop(1,"#060606"),n.fillStyle=i,n.fillRect(0,0,e,t)}),stars:()=>sn(256,4,(n,e,t)=>{for(let i=0;i<e;i+=8){let s=Math.round(Xt()**2*255);n.fillStyle=`rgb(${s},${s},${s})`,n.fillRect(i,0,8,t)}}),half:()=>sn(256,4,(n,e,t)=>{for(let i=0;i<e;i++)n.fillStyle=i<e/2?`hsl(${i/e*720},100%,55%)`:"#050505",n.fillRect(i,0,1,t)}),poster1:()=>sn(512,700,(n,e,t)=>{n.fillStyle="#e2683c",n.fillRect(0,0,e,t),n.fillStyle="#ffd98a",n.beginPath(),n.arc(e/2,300,170,0,7),n.fill(),n.fillStyle="#22303a",n.fillRect(150,210,212,250),n.fillStyle="#3f9bd8",n.beginPath(),n.arc(256,290,52,0,7),n.fill(),n.fillStyle="#22303a",n.beginPath(),n.arc(256,290,16,0,7),n.fill(),n.strokeStyle="#fff",n.lineWidth=9,n.beginPath(),n.moveTo(362,420),n.bezierCurveTo(480,400,400,560,512,540),n.stroke(),n.fillStyle="#fff6e2",n.textAlign="center",n.font="800 58px sans-serif",n.fillText("DUST NEVER",e/2,575),n.fillText("SLEEPS",e/2,640),n.font="700 26px sans-serif",n.fillText("CLEAN PC WEEK 1998",e/2,80),ho(n,e,t,5e3,.1)}),poster2:()=>sn(512,700,(n,e,t)=>{n.fillStyle="#1e4258",n.fillRect(0,0,e,t),n.strokeStyle="rgba(220,240,250,.8)",n.lineWidth=3,n.strokeRect(90,120,332,420);for(let[i,s,r,o]of[[150,170,100,100],[310,160,20,160],[345,160,20,160],[120,400,240,24],[130,320,110,24]])n.strokeRect(i,s,r,o);n.beginPath(),n.arc(200,220,36,0,7),n.stroke(),n.fillStyle="rgba(220,240,250,.92)",n.textAlign="center",n.font="700 38px monospace",n.fillText("KNOW YOUR BOARD",e/2,80),n.font="22px monospace",n.fillText("FIG. 1: THE PATIENT",e/2,590),ho(n,e,t,5e3,.08)}),screen:()=>sn(512,300,(n,e,t)=>{let i=n.createLinearGradient(0,0,e,t);i.addColorStop(0,"#1d6f9b"),i.addColorStop(1,"#2d3f7c"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="#f4f7f9",n.fillRect(140,46,300,190),n.fillStyle="#d3dee4",n.fillRect(140,46,300,24);for(let s=0;s<5;s++)n.fillStyle=s?"#8fa3ae":"#ffc83d",n.fillRect(158,88+s*28,14,14),n.fillStyle="#60727c",n.fillRect(184,90+s*28,Ot(110,230),9);for(let s=0;s<4;s++)n.fillStyle=["#ffc83d","#e2683c","#7ff0d0","#fff"][s],n.fillRect(28,34+s*54,34,30);n.fillStyle="rgba(10,20,30,.7)",n.fillRect(0,t-26,e,26)}),clock:()=>sn(512,512,(n,e)=>{n.fillStyle="#f7f3e8",n.fillRect(0,0,e,e),n.translate(e/2,e/2),n.fillStyle="#20282d",n.textAlign="center",n.textBaseline="middle",n.font="700 54px sans-serif";for(let t=0;t<60;t++){let i=t*Math.PI/30;n.save(),n.rotate(i),n.fillRect(-(t%5?1.5:5),-232,t%5?3:10,t%5?12:26),n.restore(),t%5===0&&n.fillText(String(t/5||12),Math.sin(i)*172,-Math.cos(i)*172)}}),note:()=>sn(256,256,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#f5dc6a"),i.addColorStop(1,"#ffeb8c"),n.fillStyle=i,n.fillRect(0,0,e,t),n.strokeStyle="#3a4660",n.lineWidth=5,n.lineCap="round";for(let s=60;s<220;s+=36){n.beginPath(),n.moveTo(26,s);for(let r=26;r<Ot(150,228);r+=9)n.lineTo(r,s+Ot(-6,6));n.stroke()}}),shadow:()=>sn(256,256,(n,e)=>{let t=n.createRadialGradient(e/2,e/2,8,e/2,e/2,e/2);t.addColorStop(0,"rgba(0,0,0,.62)"),t.addColorStop(.6,"rgba(0,0,0,.3)"),t.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)}),town:()=>sn(1024,512,(n,e,t)=>{for(let[i,s,r,o]of[["rgba(70,92,112,.85)",90,210,16],["rgba(38,52,66,1)",50,140,13]])for(let a=0;a<o;a++){let l=e/o+8,c=Ot(s,r),h=a*e/o;n.fillStyle=i,n.fillRect(h,t-c,l,c),Xt()<.5&&(n.beginPath(),n.moveTo(h,t-c),n.lineTo(h+l/2,t-c-34),n.lineTo(h+l,t-c),n.fill())}}),townlights:()=>sn(1024,512,(n,e,t)=>{for(let i=0;i<150;i++)n.fillStyle=`rgba(255,${Math.round(Ot(190,225))},130,${Ot(.5,1)})`,n.fillRect(Math.round(Xt()*85)*12,t-12-Math.round(Xt()*9)*13,5,7)})};function Pn(n,e){let t=`${n}:${e??""}`;return Bb[t]??=zb[n](e)}function cm(n,e,t,i,s){let r=n.attributes.uv,o=[[i,t],[i,t],[e,i],[e,i],[e,t],[e,t]],a=r.count/6;for(let l=0;l<r.count;l++){let[c,h]=o[Math.floor(l/a)];r.setXY(l,r.getX(l)*c/s,r.getY(l)*h/s)}}var Ia=new P;function fi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ia.copy(e),Ia[i]=0,Ia.normalize();let c=.5*o/(o+a),h=1-Ia.angleTo(n)/l;return Math.sign(Ia[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Jc=class n extends Rn{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new P,c=new P,h=new P(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,f=u.length/6,_=new P,x=.5/o;for(let m=0,y=0;m<u.length;m+=3,y+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/f)){case 0:_.set(1,0,0),p[y+0]=fi(_,c,"z","y",r,i),p[y+1]=1-fi(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),p[y+0]=1-fi(_,c,"z","y",r,i),p[y+1]=1-fi(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),p[y+0]=1-fi(_,c,"x","z",r,e),p[y+1]=fi(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),p[y+0]=1-fi(_,c,"x","z",r,e),p[y+1]=1-fi(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),p[y+0]=1-fi(_,c,"x","y",r,e),p[y+1]=1-fi(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),p[y+0]=fi(_,c,"x","y",r,e),p[y+1]=1-fi(_,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function um(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new gn;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==n[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=hm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][d]);let f=hm(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function hm(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?kn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Nn(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let f=0;f<t;f++){let _=h.getComponent(d,f);a.setComponent(d+u,f,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Gb=new Float64Array(1),fT=new Int32Array(Gb.buffer);var pt=n=>n/90,wi=-.95,Hb=-2.44,Vb=1.96,Bi=(n,e)=>[Hb+pt(n),Vb-pt(e)];function ri(n,{tex:e,tone:t,rough:i=.62,metal:s=0,bump:r=.6,tile:o,fit:a,round:l,keep:c,...h}={}){let u=e?Pn(e,t):null;return new _n({color:t===void 0?n:16777215,map:u,bumpMap:u,bumpScale:r,roughness:i,metalness:s,...h})}function uo(n,e,t){let{tex:i,tone:s,rough:r=.62,metal:o=0,bump:a=.6,tile:l,fit:c,round:h,keep:u,...d}=t;return!u&&!Object.keys(d).length&&Object.assign(n.userData,{finish:JSON.stringify([i,s,r,o,a]),color:s===void 0?e:16777215}),n.castShadow=n.receiveShadow=!0,n}function X(n,e,t,i,s,r=0,o=0,a=0,l={}){let c=Math.min(e,t,i),h=l.round??(c>.09?Math.min(c*.16,.06):0),u=h>.006?new Jc(e,t,i,1,h):new Rn(e,t,i);l.tex&&!l.fit&&cm(u,e,t,i,l.tile||4);let d=uo(new Ke(u,ri(s,l)),s,l);return d.position.set(r,o,a),n.add(d),d}function ot(n,e,t,i,s,r,o,a=24,l={}){let c=uo(new Ke(new Ms(e,e,t,a),ri(i,l)),i,l);return c.rotation.x=Math.PI/2,c.position.set(s,r,o),n.add(c),c}function eh(n,e,t,i,s,r,o,a={}){let l=uo(new Ke(new Wn(e,t,6,28),ri(i,a)),i,a);return l.position.set(s,r,o),n.add(l),l}function Bn(n,e,t,i,s,r=!1){let o=new Ke(e,new Fn({color:2106923}));return o.position.set(t,i,s),o.name="lamp",o.userData.dots=r,n.add(o),o}var as=(n,e,t)=>new Rn(n,e,t),je={round:0},Zu={};function Wb(n){if(Zu[n])return Zu[n];let[e,t,i,s,r]=JSON.parse(n),o=ri(16777215,{tex:e??void 0,tone:t??void 0,rough:i,metal:s,bump:r});return o.color.set(16777215),o.vertexColors=!0,o.userData.shared=!0,Zu[n]=o}function nh(n){n.updateMatrixWorld(!0);let e=n.matrixWorld.clone().invert(),t=new Map,i=[],s=o=>{for(let a of o.children)a.name==="rotor"?nh(a):a.userData.go===void 0&&a.name!=="keep"&&(a.isMesh&&a.userData.finish&&(t.has(a.userData.finish)||t.set(a.userData.finish,[]),t.get(a.userData.finish).push(a),i.push(a)),s(a))};s(n);let r=new ze;for(let[o,a]of t){let l=a.map(h=>{let u=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();u.applyMatrix4(e.clone().multiply(h.matrixWorld)),r.set(h.userData.color);let d=u.attributes.position.count,p=new Float32Array(d*3);for(let f=0;f<d;f++)r.toArray(p,f*3);return u.setAttribute("color",new Nn(p,3)),u}),c=new Ke(um(l),Wb(o));c.castShadow=a.some(h=>h.castShadow),c.receiveShadow=!0,n.add(c);for(let h of l)h.dispose()}for(let o of i)o.removeFromParent(),o.geometry.dispose(),o.material.dispose();return n.name==="rotor"&&n.traverse(o=>{o.castShadow=!1}),n}var Ju=new Map;function Kc(n,e){if(!Ju.has(n)){let t=new dt;e(t),nh(t),t.traverse(i=>{i.isMesh&&(i.geometry.userData.shared=!0,i.material.userData.shared=!0)}),Ju.set(n,t)}return Ju.get(n).clone()}var si={metal:.85,rough:.36,tex:"metal",tile:1.6,bump:.15},_t={metal:.6,rough:.42},$t={metal:.9,rough:.28},dn={rough:.45},zi={metal:.9,rough:.34};function Ns(n,e,t,i,s,{color:r=5858155,frame:o=2303787,blades:a=7,joined:l=!1,leds:c=0,square:h=!0,deep:u=.26}={}){let d=new dt;d.position.set(t,i,s);let p=e*1.075;if(h){for(let _ of[-1,1])X(d,p*2,p*.09,u,o,0,_*p*.955,0,{...dn,round:0}),X(d,p*.09,p*2,u,o,_*p*.955,0,0,{...dn,round:0});for(let _ of[0,1,2,3]){let x=X(d,p*.5,p*.16,u*.9,o,Math.cos(_*1.571+.785)*p*1.13,Math.sin(_*1.571+.785)*p*1.13,0,je);x.rotation.z=_*1.571+2.356}}eh(d,e*.985,e*.05,o,0,0,u*.36,dn),eh(d,e*.985,e*.05,o,0,0,-u*.36,dn);for(let _ of[.5,2.6,4.7]){let x=X(d,e,.05,.03,o,Math.cos(_)*e*.5,Math.sin(_)*e*.5,-u*.4,je);x.rotation.z=_}c&&(Bn(d,new Wn(e*.93,e*.045,6,48),0,0,u*.42),c>30&&Bn(d,new Wn(e*.3,e*.03,6,32),0,0,u*.4));let f=new dt;f.name="rotor";for(let _=0;_<a;_++){let x=new Rn(e*.66,e*(a>7?.32:.44),.02,3,1,1),m=x.attributes.position;for(let E=0;E<m.count;E++)m.setY(E,m.getY(E)-(m.getX(E)/e)**2*e*.3*Math.sign(m.getX(E)));x.computeVertexNormals(),x.translate(e*.56,0,0),x.applyMatrix4(new wt().makeRotationX(.55));let y=uo(new Ke(x,ri(r,{rough:.5})),r,{rough:.5});y.rotation.z=_*Math.PI*2/a,f.add(y)}return l&&eh(f,e*.88,e*.035,r,0,0,0,{rough:.5}),ot(f,e*.28,u*.55,r,0,0,.02,20,{rough:.5}),ot(f,e*.17,.01,14278627,0,0,u*.3+.022,16,{rough:.8}),d.add(f),n.add(d),d}var qn={psu:{at:[-1.6,-2.1,0],size:[1.78,.96,1.67],screws:[[-.8,.39,.86],[.8,-.39,.86]]},board:{at:[-1.085,.265,wi],size:[2.71,3.39,.06],screws:[[.475,1.625,.07],[1.285,1.625,.07],[-1.245,-.125,.07],[1.285,-.125,.07]]},cpu:{at:[-1.03,1,wi+.09],size:[.5,.5,.1],screws:[]},cooler:{at:[-1.03,1,wi+.15],size:[1.1,1.3,1],mid:[0,0,.5],screws:[[-.52,-.5,.06],[.52,.5,.06]]},ram1:{at:[-.29,1.01,wi+.09],size:[.1,1.5,.46],mid:[0,0,.23],screws:[]},ram2:{at:[-.07,1.01,wi+.09],size:[.1,1.5,.46],mid:[0,0,.23],screws:[]},ssd:{at:[-1.41,.14,wi+.08],size:[.92,.27,.09],screws:[[.55,0,.04]]},gpu:{at:[-2.47,-.06,wi+.13],size:[3,.55,1.45],mid:[1.5,-.22,.72],screws:[[.05,.15,.95]]},fan1:{at:[2.32,1.62,.05],size:[.28,1.33,1.33],screws:[[0,.6,.73]]},fan2:{at:[2.32,.2,.05],size:[.28,1.33,1.33],screws:[[0,-.6,.73]]},fan3:{at:[-1,2.44,.05],size:[1.33,.28,1.33],screws:[[.6,0,.73]]},sleeves:{at:[-.6,-2.05,.5],size:[.16,.5,.46],screws:[]},hub:{at:[1.35,-1.45,-1.02],size:[.75,.42,.16],screws:[]},strip1:{at:[0,2.5,.97],size:[4.5,.18,.18],screws:[]},strip2:{at:[2.44,-.05,.97],size:[.18,4.5,.18],screws:[]},strip3:{at:[.75,-2.5,.97],size:[3.4,.18,.18],screws:[]},panel:{at:[0,0,1.16],size:[5.1,5.3,.06],screws:[[2.42,2.4,.07],[2.42,-2.4,.07]]}},ym=[[-1,1.9,.35],[.95,-.75,-.75],[-1.6,-1.5,.55],[1.2,1.4,-.85],[-.5,.12,.35],[1.5,-2.45,.35]],ih={240:3.08,280:3.5,360:4.41};function sh(n,e){return e==="top"?{x:n===360?0:-.35,y:2.42,z:.06,turn:0}:{x:2.34,y:(n===360?.05:.85)*(e==="low"?-1:1),z:.06,turn:-Math.PI/2}}function vm(n,e){let t=sh(n,e),i=ih[n],s=n===280?1.55:1.33;return{x:t.x-(t.turn?.15:0),y:t.y-(t.turn?0:.15),z:t.z,size:t.turn?[.6,i,s]:[i,.6,s]}}function ju(n,e){let t=sh(n,e),i=ih[n]/2-.14;return[.28,-.28].map(s=>t.turn?new P(t.x-.18,t.y-i,s+.06):new P(t.x+i,t.y-.18,s+.06))}function bm(n,e){let{at:t,screws:i}=qn[n],s=le[e?.id],r=i.map(o=>o.map((a,l)=>a+t[l]));if(n==="cooler"&&s?.rad){let o=sh(s.rad,e.at),a=ih[s.rad]/2-.32;for(let l of[-1,1])r.push(o.turn?[o.x,o.y+l*a,.8]:[o.x+l*a,o.y,.8]);if(s.loop)for(let l of[La.blockIn,La.blockOut,La.tank])r.push([l.x,l.y,l.z+.16])}return r}var Ue=(n,e,t)=>new P(n,e,t);function Xb(n,e,t){let{at:i}=qn.board,s=new dt;s.position.set(-i[0],-i[1],-i[2]),n.add(s);let r=e.short?244:304.8,o=wi+.03,a=(f,_,x,m,y,E,w,T=0)=>{let[M,g]=Bi((f+x)/2,(_+m)/2);return X(s,pt(x-f),pt(m-_),pt(y),E,M,g,o+pt(T+y/2),w)},l=(f,_,x,m,y,E)=>{let[w,T]=Bi(f,_);return ot(s,pt(x),pt(m),y,w,T,o+pt(m/2),14,E)};{let[f,_]=Bi(122,r/2);X(s,pt(244),pt(r),.05,16777215,f,_,wi,{tex:"board",tone:t,fit:!0,rough:.5,metal:.08,bump:.7,round:0})}let c={moss:{slot:2843332,slot2:1842978,choke:13148211},slate:{slot:1382685,choke:7041656},slatepro:{slot:3815991,choke:7041656,sink:5066314},flint:{slot:1382685,choke:7041656,sink:5989226},basalt:{slot:15330542,choke:12107716,sink:13225939},basaltpro:{slot:1382685,choke:3817542,sink:1776930},veil:{slot:15330542,choke:12107716,sink:15132903},anvil:{slot:1382685,choke:9067056,sink:2367517}}[t],h=["basalt","veil"].includes(t)?{rough:.5,metal:.35}:_t;for(let[f,_,x]of[[8,34,11976645],[40,66,11976645],[72,96,11976645],[104,126,11976645],[132,152,11976645]])a(-4,f,24,_,26,x,si);for(let[f,_]of[[44,11740702],[52,2053576],[60,1382685]])a(-5,f,25,f+5,20,_,je,6);a(96,50,157,123,4,11450559,$t),a(103,60,150,113,5,t==="basalt"||t==="veil"?15790575:1777442,dn),a(108,66,145,107,5.6,11112270,{metal:.8,rough:.45}),a(159,56,161,118,6,14015970,$t);for(let f=0;f<9;f++)a(80,46+f*8.6,87,53+f*8.6,7,c.choke,{rough:.55,metal:t==="moss"?.6:.2}),l(92,49.5+f*8.6,3,8,13620954,$t);for(let f=0;f<7;f++)a(92+f*9.4,37,100+f*9.4,44,7,c.choke,{rough:.55,metal:t==="moss"?.6:.2});for(let f=0;f<4;f++){let _=184+f*10,x=f%2?c.slot:c.slot2||c.slot;a(_-3.4,13,_+3.4,158,7,x,dn),a(_-.8,20,_+.8,151,7.4,724238,je);for(let m of[12,154])a(_-3.2,m,_+3.2,m+6,12,t==="moss"?15328472:12963024,dn);if(["basaltpro","anvil","slatepro"].includes(t))for(let m of[-3.6,3.3])a(_+m,16,_+m+.4,155,7.6,13226454,$t)}a(232,45,243,96,13,t==="moss"?15328472:c.slot,dn);for(let f=0;f<12;f++)for(let _ of[234.6,239])a(_,47+f*4.1,_+2.6,49.6+f*4.1,13.2,329223,je);for(let f of t==="moss"?[56]:[42,62])a(f,3,f+18,13,13,t==="moss"?15328472:c.slot,dn);let u=[[182,89]];if(e.short?u.push([222,25]):u.push([243,89],[284,25]),u.forEach(([f,_],x)=>{!x&&!["moss","slate"].includes(t)&&a(41,f-5,43+_,f+5,9,13226454,$t),a(42,f-3.7,42+_,f+3.7,11,c.slot,dn),a(44,f-.8,40+_,f+.8,11.3,329223,je),a(42+_,f-3,48+_,f+3,9,c.slot,dn)}),l(53,208,10,5,14278627,$t),!e.short)for(let f=0;f<4;f++)l(20+f*5.4,285-f%2*5,2.6,9,t==="moss"?1777442:13212206,dn);for(let f=0;f<9;f++){let _=40+f*21;a(_,r-9,_+14,r-4,8,f%4===3?2843332:1382685,je);for(let x=0;x<5;x++)a(_+1.2+x*2.6,r-7.4,_+2+x*2.6,r-6.6,11,14268506,je)}for(let f=0;f<3;f++)a(228,185+f*16,243,197+f*16,9,f?1382685:c.slot,dn);for(let f=0;f<e.argb+e.rgb;f++)a(168+f*9,3,174+f*9,8,7,f<e.argb?15790575:1382685,je);let d=(f,_,x,m,y,E,w,T=h)=>{a(f,_,x,m,y,E,T);let M=m-_>x-f;for(let g=1;g<w;g++){let S=g/w;M?a(f-.2,_+(m-_)*S-.9,x+.2,_+(m-_)*S+.9,y+.4,724238,je):a(f+(x-f)*S-.9,_-.2,f+(x-f)*S+.9,m+.2,y+.4,724238,je)}},p=(f,_,x,m,y,E,w=h)=>a(f,_,x,m,y,E,w);if(t==="moss"&&d(188,196,216,224,14,10134699,6,si),t==="slate"&&(d(50,46,74,130,22,4870487,9),d(186,192,220,226,10,2896182,5)),t==="slatepro"){d(46,40,77,136,28,c.sink,7),d(76,3,156,33,28,c.sink,7),a(47,14,78,42,27,10849635,{rough:.7}),p(180,170,226,244,9,c.sink),a(184,176,222,190,10,10849635,{rough:.7}),a(28,150,150,172,8,3815991,_t);for(let[f,_]of[[50,20],[150,8],[184,238],[222,238],[32,154],[146,154]]){let x=l(f,_,2.6,_>100?11:30,13219983,$t);x.geometry.dispose(),x.geometry=new Ms(pt(2.8),pt(2.8),pt(_>100?11:30),6)}}if(t==="flint"){a(-3,2,46,154,30,2369580,_t),d(48,18,76,142,26,c.sink,5),d(78,3,156,32,26,c.sink,4),p(182,170,226,244,8,c.sink),a(186,230,210,233,8.6,2602924,je),a(26,150,152,172,8,c.sink,_t);{let f=a(8,60,34,63,31,2602924,je);f.rotation.z=.8}}if(t==="basalt"){a(-3,2,46,154,30,14672869,h),d(48,16,77,144,26,c.sink,3),d(78,2,158,33,26,c.sink,3),p(180,168,226,250,8,c.sink),a(24,149,162,173,8,c.sink,h),a(24,194,172,216,7,c.sink,h),a(4,20,14,138,31,16777215,{tex:"wood",tone:13215612,tile:1.5,rough:.7}),a(180,232,226,244,9,16777215,{tex:"wood",tone:13215612,tile:1.5,rough:.7});{let[f,_]=Bi(30,30);Bn(s,as(pt(2),pt(40),.02),f,_-.2,o+pt(31))}}if(t==="basaltpro"){let f={metal:.75,rough:.16};a(-3,1,46,156,34,1316378,f),d(47,12,78,146,32,2764341,9),d(77,1,159,35,32,2764341,7),a(20,148,168,174,10,1316378,f),a(20,193,172,234,9,1316378,f),a(20,252,172,276,8,1316378,f),a(172,166,226,292,10,1316378,f);for(let[m,y]of[[70,.12],[90,.12]]){let[E]=Bi(62,0),[,w]=Bi(0,m),T=ot(s,pt(3),pt(60),12089928,E,w,o+pt(33),12,zi);T.rotation.set(0,0,0),T.scale.y=y*8}let[_,x]=Bi(199,210);for(let m of[-.5,0,.5]){let y=Bn(s,as(.02,.42,.012),_+Math.sin(m)*.24,x+Math.cos(m)*.24,o+pt(10.6));y.rotation.z=-m}Bn(s,new Ms(.05,.05,.012,20).rotateX(Math.PI/2),_,x,o+pt(10.6));{let[m,y]=Bi(20,80);Bn(s,as(.025,1.1,.012),m,y,o+pt(34.6))}a(226,104,240,114,7,329223,dn);for(let m of[229,234])a(m,105.6,m+3,112.4,7.4,14168618,je)}if(t==="veil"){a(-3,0,95,48,26,c.sink,h),a(-3,48,77,146,26,c.sink,h),a(95,0,160,35,26,c.sink,h),a(14,126,178,176,9,c.sink,h),a(14,189,226,236,9,c.sink,h),a(14,250,226,291,9,c.sink,h),a(178,163,226,190,9,c.sink,h);for(let f of[40,110])a(f,212,f+46,213,9.4,12173507,je)}if(t==="anvil"){d(46,14,78,146,36,c.sink,14),d(78,1,158,35,36,c.sink,10),p(182,176,226,236,10,c.sink),a(24,149,152,173,9,c.sink,_t);for(let f of[40,52]){let[_,x]=Bi(120,f-30);ot(s,pt(3.2),pt(84),12089928,_,x,o+pt(37),12,zi).rotation.set(0,0,Math.PI/2)}a(206,2,230,11,8,329223,dn);for(let f=0;f<4;f++)a(208+f*5.4,3.6,211+f*5.4,9.4,8.4,14837820,je);for(let f=0;f<4;f++)l(226,112+f*11,3.6,7,[11740702,10134699,10134699,13212206][f],dn);{let[f,_]=Bi(204,206);Bn(s,new Wn(.17,.015,6,32),f,_,o+pt(10.6))}}}function dm(n,e,{white:t=!1,leds:i=0,color:s,at:r}){let o=sh(e,r),a=qn.cooler.at,l=ih[e],c=e===280?1.55:1.33,h=t?15527661:1909029,u=new dt;u.position.set(o.x-a[0],o.y-a[1],o.z-a[2]),u.rotation.z=o.turn,n.add(u),X(u,l-.42,.26,c-.1,16777215,0,0,0,{tex:"fins",tone:0,tile:.7,rough:.6,metal:.4,round:0});for(let p of[-1,1])X(u,.21,.3,c,h,p*(l/2-.105),0,0,_t),X(u,l,.3,.05,h,0,0,p*(c/2-.025),{..._t,round:0});let d=e===280?2:e/120;for(let p=0;p<d;p++){let f=Ns(u,c*.465,(p-(d-1)/2)*c*1.005,-.29,0,{color:s??(t?14673126:3818057),frame:t?15922420:1909029,leds:i,blades:9});f.rotation.x=Math.PI/2}}var fm=(n,e,t)=>{let i=qn.cooler.at;return ot(n,.1,.14,t,e.x-i[0],e.y-i[1],e.z-i[2],16,$t)},pm=(n,e,t,i,s,r,o,a=.05,l={metal:.85,rough:.4})=>{for(let c=i;c<=s;c+=a)X(n,e,t,.012,o,r,0,c,{...l,round:0})},Ku=(n,e,t,i,s=12089928,r=zi)=>{for(let o of e)for(let a of t)ot(n,.036,i,s,o,a,i/2,10,r)},jc=(n,e,t,i,s)=>{let r=Ns(n,i,e,0,t,s);return r.rotation.y=Math.PI/2,r},$b={round(n,e){ot(n,.2,e*.7,12089928,0,0,e*.35,24,zi);for(let t=0;t<40;t++){let i=t*.157,s=X(n,.34,.012,e*.62,13818333,Math.cos(i)*.36,Math.sin(i)*.36,e*.36,{..._t,round:0});s.rotation.z=i+.35}Ns(n,.44,0,0,e*.86,{square:!1,color:2303787,deep:.18});for(let t of[.785,2.356,3.927,5.498]){let i=X(n,.32,.09,.06,1777443,Math.cos(t)*.6,Math.sin(t)*.6,.16,dn);i.rotation.z=t,ot(n,.06,.22,15330542,Math.cos(t)*.72,Math.sin(t)*.72,.12,12,dn)}},flat(n,e){X(n,.48,.48,.1,12089928,0,0,.05,zi);for(let t of[-.2,0,.2])X(n,1.1,.07,.07,12089928,0,t,.15,zi);for(let t=-.55;t<=.55;t+=.05)X(n,.012,1.02,e*.42,13818333,t,0,.2+e*.21,{..._t,round:0});Ns(n,.48,0,0,e-.1,{color:3818057,deep:.18})},flower(n,e){ot(n,.24,.12,12089928,0,0,.06,24,zi);for(let t=0;t<44;t++){let i=t*Math.PI*2/44;X(n,.42,.012,e*.78,t%2?15043240:15906504,Math.cos(i)*.4,Math.sin(i)*.4,e*.5,{metal:.6,rough:.35,round:0}).rotation.set(0,0,i)}eh(n,.44,.025,14278627,0,0,e*.92,$t),Ns(n,.36,0,0,e*.72,{square:!1,color:15527661,frame:14278627,deep:.16})},tower(n,e,t){let i=t.pair,s=i?15330540:13818333;X(n,.5,.5,.11,13226454,0,0,.055,$t),Ku(n,[-.2,.02],[-.42,-.15,.15,.42],e-.02,i?15330540:12089928,i?_t:zi),pm(n,.6,1.36,.5,e-.07,-.1,s),X(n,.62,1.38,.03,i?16053748:2303787,-.1,0,e-.045,_t);let r={color:i?10334372:5858155,frame:i?15922420:2303787,joined:i};jc(n,.34,(e+.5)/2,.61,r),i&&jc(n,-.55,(e+.5)/2,.61,r)},dual(n,e,t){let[i,s,r]=t.leds?[3159611,1316634,3818057]:t.level>4?[13818333,3104670,4161476]:[2896182,1777443,4870487];X(n,.52,.52,.11,13226454,0,0,.055,$t),Ku(n,[-.88,-.62,-.06,.12],[-.5,-.18,.18,.5],e-.02,13226454,$t),X(n,1.1,.06,.05,13226454,-.38,.18,.14,$t),X(n,1.1,.06,.05,13226454,-.38,-.18,.14,$t);for(let o of[-.75,.03])pm(n,.48,1.44,.5,e-.07,o,i,.05,{metal:.8,rough:.42}),X(n,.5,1.46,.035,s,o,0,e-.045,_t);if(jc(n,-.36,(e+.5)/2,.62,{color:r}),jc(n,.42,(e+.5)/2,.62,{color:r}),t.leds)for(let o of[-.75,.03])Bn(n,as(.03,1.1,.014),o,0,e-.02)},arch(n,e){X(n,.5,.5,.11,13226454,0,0,.055,$t);for(let t=0;t<6;t++){let i=-.45+t*.18,s=new ns([Ue(.2,i*.5,.12),Ue(-.45,i*.8,.14),Ue(-.8,i,.4),Ue(-.78,i,e-.55),Ue(-.4,i,e-.33),Ue(.5,i,e-.33)]),r=uo(new Ke(new Ss(s,24,.036,8),ri(2896182,_t)),2896182,_t);n.add(r)}for(let t=-.62;t<=.55;t+=.05)X(n,.012,1.5,.3,3817542,t,0,e-.4,{..._t,round:0});Ns(n,.62,-.03,0,e-.13,{color:4870487})},fanless(n,e){X(n,.56,.56,.12,2896182,0,0,.06,_t),Ku(n,[-.4,-.1,.2],[-.4,.4],e,1909029,_t);for(let t=0;t<9;t++)X(n,1.36,1.62,.035,2303787,-.12,0,.42+t*((e-.46)/8),{metal:.5,rough:.55,round:.012})},aio(n,e,t,i){let s=t.white?15790833:1909029,r=qn.cooler.at,o=new dt;o.name="body",n.add(o),ot(o,.46,.2,2896182,0,0,.1,24,_t),ot(o,.44,e-.2,s,0,0,.2+(e-.2)/2,6,{rough:.35,metal:.3}),ot(o,.33,.03,t.white?14278627:790032,0,0,e+.01,6,{rough:.1,metal:.7}),Bn(o,new Wn(.375,.022,6,6),0,0,e+.012),dm(n,t.rad,{white:t.white,at:i}),ju(t.rad,i).forEach((l,c)=>{fm(n,l,s);let h=Ue(.42,.13-c*.26,.3),u=Ue(l.x-r[0],l.y-r[1],l.z-r[2]),d=i==="top"?[Ue(.95,.12-c*.3,.75),Ue(u.x-.1+c*.12,.55,1)]:[Ue(.95,-.1-c*.28,.85),Ue((u.x+.9)/2,(u.y-.6)/2-c*.12,1.25)],p=uo(new Ke(new Ss(new ns([h,...d,u]),40,.062,10),ri(t.white?14935781:1382427,{rough:.9})),t.white?14935781:1382427,{rough:.9});n.add(p)})},loop(n,e,t,i){let s=qn.cooler.at,r=new dt;r.name="body",n.add(r),X(r,.78,.78,.12,2303787,0,0,.06,_t),X(r,.72,.72,.06,14278627,0,0,.15,$t),X(r,.3,.42,.03,12089928,0,0,.19,zi),X(r,.74,.74,.2,15398650,0,0,.29,{transparent:!0,opacity:.22,rough:.05}).castShadow=!1,Bn(r,as(.7,.02,.02),0,-.36,.2),dm(n,t.rad,{at:i});let o=new dt;o.position.set(th.x-s[0],th.y-s[1],th.z-s[2]),n.add(o),X(o,.86,.5,.86,2303787,0,-.85,0,_t);{let a=ot(o,.38,.06,14278627,0,-.57,0,28,$t);a.rotation.x=0;let l=ot(o,.36,.12,2303787,0,.62,0,28,_t);l.rotation.x=0}{let a=ot(o,.32,1.12,15398650,0,.02,0,28,{transparent:!0,opacity:.2,rough:.05});a.rotation.x=0,a.castShadow=!1}{let a=Bn(o,new Wn(.34,.018,6,32),0,-.53,0);a.rotation.x=Math.PI/2}for(let a of[...ju(t.rad,i),La.pump])fm(n,a,13226454)}},th={x:1.05,y:-1.72,z:.15},La={blockIn:Ue(-1.2,1,-.35),blockOut:Ue(-.86,1,-.35),pump:Ue(.75,-2.55,.62),tank:Ue(1.05,-1,.15)};function qb(n,e){let t=pt(e.length),i=pt(e.high),s=pt(e.thick),r=e.shell??2369580,o=e.color,a=!!e.shell,l={rough:.42,metal:.25};for(let u=0;u<Math.max(2,Math.round(s/.225));u++)X(n,.04,.2,i+.12,12831696,0,.02-u*.225,i/2-.02,si);X(n,t-.05,.02,i-.14,1316891,t/2,0,i/2-.02,je),X(n,.95,.02,.12,13215050,1,0,-.04,{...$t,round:0});let c=(u,d,p,f=i+.012)=>Bn(n,as(u,.05,.016),d,p,f),h=(u,d,p)=>{let f=Ns(n,u,d,-s+.02,i/2,{square:!1,deep:.16,color:3818057,frame:r,...p});f.rotation.x=Math.PI/2};if(e.shape==="single"){X(n,t*.86,s*.62,i*.86,r,t*.48,-s*.52,i*.5,l),X(n,t*.3,.06,.012,o,t*.5,-s*.5,i*.935,je);for(let u=0;u<12;u++)X(n,.02,s*.3,i*.84,11450559,.25+u*(t*.062),-s*.16,i*.5,{..._t,round:0});h(Math.min(.5,i*.38),t*.48)}if(e.shape==="dual"||e.shape==="triple"){let u=e.shape==="dual"?2:3;X(n,t,.03,i,a?14672868:3817542,t/2,.045,i/2,si);for(let d=.2;d<t-.06;d+=.05)X(n,.012,s*.45,i*.95,11976645,d,-s*.28,i/2,{..._t,round:0});X(n,t-.04,s*.5,i,r,t/2,-s*.68,i/2,l),X(n,t*.62,s*.2,.05,r,t*.42,-s*.32,i-.02,l),X(n,t*.5,.05,.02,o,t*.42,-s*.62,i+.005,je);for(let d=0;d<7;d++)X(n,.05,.034,i*.5,724238,t-.62+d*.075,.05,i/2,je);for(let d=0;d<u;d++)h(Math.min(.55,t/u*.46),t*(d+.5)/u,a?{color:9413526}:{});e.leds&&c(t*.3,t*.3,-s*.3)}if(e.shape==="blower"){X(n,t,s,i,1909029,t/2,-s/2+.03,i/2,l),X(n,t,.03,i,3817542,t/2,.045,i/2,si);for(let u=0;u<6;u++)X(n,.02,s*.7,.02,o,.4+u*.12,-s*.45,i+.004,je);X(n,t*.38,s*.32,.02,12831696,t*.56,-s*.45,i+.005,si),h(.38,t-.55)}if(e.shape==="slim"){X(n,t,.05,i,5989226,t/2,.03,i/2,si);for(let u of[.06,i-.06])X(n,t,s,.1,11450559,t/2,-s/2+.03,u,si);for(let u of[.1,t/2,t-.06])X(n,.1,s,i,11450559,u,-s/2+.03,i/2,si);for(let u=.2;u<t-.1;u+=.045)X(n,.01,s*.72,i*.84,2896182,u,-s*.45,i/2,{..._t,round:0});for(let u of[.27,.74])h(.55,t*u);c(t*.26,t*.5,-s*.4)}if(e.shape==="flagship"){X(n,t,.05,i,2896182,t/2,.055,i/2,_t),X(n,t*.3,.054,i*.5,o,t*.62,.058,i*.5,{rough:.5});for(let u=.2;u<t-.05;u+=.05)X(n,.012,s*.55,i*.97,10134699,u,-s*.32,i/2,{..._t,round:0});for(let u of[-.2,-.34])ot(n,.04,t*.7,12089928,t*.55,u,i+0,10,zi).rotation.set(0,0,Math.PI/2);X(n,t,s*.42,i+.04,1909029,t/2,-s*.78,i/2,l);for(let u of[.2,.75]){let d=X(n,.5,s*.32,.05,o,t*u,-s*.66,i+.02,l);d.rotation.z=.3}for(let u=0;u<3;u++)h(.55,t*(u+.5)/3);c(t*.82,t*.5,.02,i+.02),c(t*.5,t*.36,-s*.72,i+.045),X(n,.09,1.5-s,.09,3817542,t-.35,-s-(1.5-s)/2,i-.2,_t),X(n,.3,.05,.3,3817542,t-.35,-s,i-.2,_t)}e.shape==="water"&&(X(n,t,.04,i,2303787,t/2,.045,i/2,_t),X(n,t-.1,.1,i-.1,14278627,t/2,-.08,i/2,$t),X(n,t-.14,.16,i-.14,15398650,t/2,-.21,i/2,{transparent:!0,opacity:.24,rough:.05}).castShadow=!1,X(n,.75,.3,.22,2303787,t*.52,-.12,i+.02,_t)),e.watts>75&&X(n,.42,.14,.14,987668,t*.62+(e.water?.5:0),-.09,i-.02,dn)}var mm=[14201132,11740702,1777443,14250027,1777443,14201132],gm={psu(n,e){let t={bare:10134699,black:2303787,white:15330540,best:1777443}[e.grade],i=e.grade==="bare"?si:{rough:.55,metal:.4};X(n,1.78,.96,1.67,t,0,0,0,{...i,round:.03}),X(n,1.1,.52,.01,e.grade==="bare"?16052712:e.grade==="white"?9413526:3817542,-.05,0,.838,je),X(n,.62,.1,.01,e.grade==="best"?13212206:16054007,-.24,.12,.845,je);for(let s=0;s<3;s++)X(n,.5-s*.1,.035,.01,e.grade==="bare"?5727339:11976645,-.3,-.02-s*.08,.845,je);for(let[s,r]of[[-.8,-.4],[.8,.4]])ot(n,.05,.02,13226454,s,r,.84,6,$t);if(e.grade==="best"||e.grade==="white")for(let s=0;s<3;s++)for(let r=0;r<3;r++)X(n,.02,.2,.38,724238,.89,.28-s*.28,.5-r*.48,je);else(e.grade==="bare"?mm:mm.map(()=>1382427)).forEach((s,r)=>{ot(n,.028,.34,s,1.04,-.05+r%3*.06,.2+Math.floor(r/3)*.07,8).rotation.set(0,0,Math.PI/2)})},board:Xb,cpu(n,e){X(n,.5,.5,.04,3107401,0,0,0,je),X(n,.42,.42,.06,14278626,0,0,.035,{...si,round:.03});for(let t of[-1,1])X(n,.12,.05,.06,14278626,t*.17,0,.034,si);X(n,.2,.05,.003,e.socket==="V2"?3104670:12079919,0,.09,.067,je);for(let t=0;t<3;t++)X(n,.24-t*.05,.016,.003,8029580,-.02,.02-t*.045,.067,je)},cooler(n,e,t,i){let s=new dt;n.add(s),$b[e.shape](s,pt(e.height)-(e.rad?0:.06),e,i||"top")},ram(n,e){let t=pt(e.tall);if(X(n,.02,1.48,Math.min(t,.34),e.bare?e.color:1382427,0,0,Math.min(t,.34)/2,je),X(n,.024,1.4,.03,13215050,0,0,.015,{...$t,round:0}),e.bare){for(let s=0;s<8;s++)for(let r of[-1,1])X(n,.02,.13,.17,987668,r*.018,-.62+s*.177,.19,je);return}let i=e.leds?t-.1:t;X(n,.08,1.46,i-.06,e.color,0,0,.06+(i-.06)/2,{metal:.5,rough:.38,round:.012});for(let s of[-1,1])X(n,.086,.3,.1,e.tones[0]==="white"?13226454:5989226,0,s*.45,i*.55,{..._t,round:0});if(e.leds){let s=Bn(n,as(1.4,.07,.1),0,0,t-.05);s.rotation.z=Math.PI/2}else if(e.tall<40)for(let s=0;s<5;s++)X(n,.082,.18,.03,e.color,0,-.56+s*.28,t+.01,{metal:.5,rough:.38,round:0})},ssd(n,e){if(X(n,.89,.245,.02,1316891,0,0,0,je),X(n,.04,.22,.024,13215050,-.43,0,0,{...$t,round:0}),e.sink){X(n,.85,.27,.05,3817542,0,0,.035,_t);for(let t=0;t<5;t++)X(n,.83,.022,.05,5858155,0,-.1+t*.05,.075,{..._t,round:0});return}for(let t of[-.25,.04])X(n,.22,.19,.02,987925,t,0,.02,je);X(n,.5,.16,.004,e.gb>=1e3?3108784:15328472,-.1,0,.032,je)},gpu:qb,fan(n,e,t,i){let s=Ns(n,.62,0,0,0,{color:e.color,frame:e.frame,blades:e.blades,joined:e.ring,leds:e.leds});i==="fan3"?s.rotation.x=Math.PI/2:i&&(s.rotation.y=-Math.PI/2)},strip(n,e,t,i){let s=new dt;n.add(s),i==="strip2"&&(s.rotation.z=Math.PI/2);let r=Math.min(pt(e.length),i==="strip3"?3.3:4.5);if(X(s,r,.05,.12,e.id==="dots"?15328472:1382427,0,0,-.03,je),e.leds>12)Bn(s,as(r-.05,.075,.05),0,0,.05);else for(let o=0;o<e.leds;o++)Bn(s,as(.07,.07,.03),-r/2+r*(o+.5)/e.leds,0,.045,!0);X(s,.14,.09,.1,1382427,-r/2-.05,0,0,je)},hub(n){X(n,.75,.42,.14,1909029,0,0,0,_t);for(let e=0;e<6;e++)X(n,.08,.09,.03,15790575,-.27+e*.108,.1,.075,je);X(n,.4,.04,.01,8384720,-.1,-.09,.072,je)},sleeve(n,e){X(n,.04,.12,.44,14278627,0,0,0,je);for(let t=0;t<7;t++)for(let i of[-.03,.03])ot(n,.026,.16,e.color,0,i,-.18+t*.06,8,{rough:.9}).rotation.set(0,0,Math.PI/2)}},Mm=n=>({rough:.45,metal:n.look>1?.3:.05});function xm(n,e,t){let i=e.color,s=Mm(e),r=e.look===1?si:{rough:.6,metal:.4},o=e.look===1?10134699:new ze(i).multiplyScalar(.62).getHex();X(n,5.1,5.3,.06,o,0,0,-1.12,r);for(let[l,c]of[[.62,1.2],[.62,-.9]])X(n,.3,.75,.02,724238,l,c,-1.085,{rough:1,round:.01});for(let l of[-1,1])X(n,5.16,.1,2.3,i,0,l*2.67,0,s);X(n,.08,5.3,2.26,o,-2.55,0,0,r);for(let l=0;l<6;l++)X(n,.02,.06,.9,724238,-2.5,-.5-l*.16,.1,je);for(let l=0;l<9;l++)X(n,.02,.05,.9,724238,-2.5,1.9-l*.14,.35,je);for(let l=0;l<12;l++)X(n,.1,.02,1.1,724238,-2+l*.32,2.71,0,je);let a=(l,c,h,u,d,p,f,_=2.6)=>X(n,l,c,h,u,_,d,p,f);if(a(.1,5.3,2.3,e.front==="wood"?2367775:i,0,0,s),e.front==="office"){a(.06,.62,1.9,13221798,2.1,0,s,2.66),a(.02,.05,1.5,5722175,2.1,0,je,2.7),a(.06,.62,1.9,13221798,1.4,0,s,2.66);for(let l=0;l<7;l++)a(.03,.08,1.3,5722175,-.7-l*.18,0,je,2.66)}if(e.front==="panel"){a(.08,5,1.5,i,0,.1,s,2.69);for(let l of[-.85,1])for(let c=0;c<16;c++)a(.03,.16,.16,724238,-2.2+c*.29,l,je,2.655)}if(e.front==="mesh"){a(.05,5,2,new ze(i).multiplyScalar(.55).getHex(),0,0,{rough:.7},2.66);for(let l=-2.35;l<=2.4;l+=.19)for(let c=-.85;c<=.9;c+=.19)a(.02,.11,.11,724238,l,c,je,2.685)}if(e.front==="padded")for(let l of[-1.7,0,1.7])a(.14,1.62,2.1,new ze(i).multiplyScalar(.8).getHex(),l,0,{rough:1,round:.07},2.68);if(e.front==="wood"){a(.1,3.7,2.2,16777215,.7,0,{tex:"wood",tone:9067064,tile:3,rough:.5},2.68),a(.04,.05,2.2,13212206,-1.2,0,$t,2.68);for(let l=0;l<6;l++)a(.03,.06,1.8,724238,-1.45-l*.18,0,je,2.66)}if(e.front==="smoked"){X(n,.05,5,2.1,2765112,2.69,0,0,{transparent:!0,opacity:.82,rough:.06,metal:.4});for(let l of[-1.1,1.1])a(.12,5.2,.08,i,0,l,s,2.68)}for(let l of[-2,2])X(n,.6,.16,1.9,1843493,l,-2.79,0,{rough:.9});ot(n,.09,.05,16054007,2.2,2.73,.6,18).rotation.x=0,t&&X(n,5.1,5.3,.06,i,0,0,1.13,s)}function Yb(n,e){X(n,4.72,4.95,.04,12575722,0,0,0,{transparent:!0,opacity:.1,rough:.05,depthWrite:!1}).castShadow=!1;let t=new Ke(new di(4.72,4.95),new _n({color:0,roughness:.04,metalness:0,envMapIntensity:1.1,transparent:!0,blending:or,depthWrite:!1}));t.position.z=.025,n.add(t);let i=Mm(e);for(let s of[2.56,-2.56])X(n,5.1,.18,.08,e.color,0,s,0,i);for(let s of[2.45,-2.45])X(n,.2,5.3,.08,e.color,s,0,0,i)}function dr(n,e,t){let i=le[e];return n==="case"?Kc(`case ${e}`,s=>xm(s,i)):n==="shelf"?Kc(`shelf ${e}`,s=>xm(s,i,!0)):n==="panel"?Kc(`panel ${e}`,s=>Yb(s,i)):Kc(`${e} ${t||""} ${i.type==="fan"||i.type==="strip"?n:""}`,s=>i.type==="cooler"?gm.cooler(s,i,e,t):gm[i.type](s,{...i,id:e},e,n))}function Sm(n,e){n.add(e==="panel"?dr("panel","crate"):le[e].type==="case"?dr("shelf",e):dr(null,e,le[e].rad?"top":void 0))}var Qu=n=>{let e=le[n.parts.gpu?.id],[t,i,s]=qn.gpu.at;return e?Ue(t+pt(e.length)*.62+(e.water?.5:0),i-.09,s+pt(e.high)):Ue(0,0,0)},Zb=n=>le[n.parts.cooler?.id];function wm(n,e){let t=Qu(n),i=n.tidy;return e==="main"?i?[Ue(.62,1.2,-1.05),Ue(.52,1.2,-.75),Ue(.2,1.18,-.72)]:[Ue(-.55,-2,.3),Ue(.95,-1.5,.45),Ue(.95,.5,-.1),Ue(.2,1.18,-.72)]:e==="cpu"?i?[Ue(-1.75,2.4,-1.05),Ue(-1.77,2.15,-.75),Ue(-1.78,1.9,-.72)]:[Ue(-.9,-1.6,.3),Ue(-2.2,-1.2,-.3),Ue(-2.38,1.4,-.35),Ue(-1.78,1.9,-.7)]:e==="gpu"?i?[Ue(.62,-.9,-1.05),Ue(t.x+.35,-1.05,.2),Ue(t.x+.05,-.65,t.z+.35),t]:[Ue(-.55,-2.1,.55),Ue(t.x+.6,-1.7,1),Ue(t.x+.35,-.6,t.z+.5),t]:[n.parts.cooler?.at?Ue(-.7,1.35,-.45):Ue(-.6,1.5,0),Ue(-.55,1.75,-.4),Ue(-.66,1.86,-.72)]}var _m=(n,e,t,i)=>Ue(n.x+e,n.y+t,n.z+i);function Qc(n,e=.2){let t=new Jo,i=n[0];for(let s=1;s<n.length;s++){if(s===n.length-1){t.add(new er(i,n[s]));break}let r=n[s].clone().sub(n[s-1]).normalize(),o=n[s+1].clone().sub(n[s]).normalize(),a=Math.min(e,n[s].distanceTo(n[s-1])*.45,n[s].distanceTo(n[s+1])*.45),l=n[s].clone().addScaledVector(r,-a),c=n[s].clone().addScaledVector(o,a);t.add(new er(i,l)),t.add(new tr(l,n[s],c)),i=c}return t}function Tm(n,e){let{blockIn:t,blockOut:i,pump:s,tank:r}=La,[o,a]=ju(Zb(n).rad,n.parts.cooler.at),c=le[n.parts.gpu?.id]?.water&&[_m(Qu(n),-.85,0,.14),_m(Qu(n),-.45,0,.14)],h=.92,u=n.parts.cooler.at!=="top",d=p=>u?[p,Ue(p.x,p.y,h),Ue(1.75,p.y,h),Ue(1.75,o.y,h),Ue(1.75,o.y,o.z),o]:[p,Ue(p.x,p.y,h),Ue(o.x,p.y,h),Ue(o.x,o.y-.4,o.z),o];return Qc(e==="tube1"?[s,Ue(s.x,s.y,h),Ue(-1.95,s.y,h),Ue(-1.95,1,h),Ue(t.x,1,h),t]:e==="tube2"?c?[i,Ue(i.x,1,h+.1),Ue(c[0].x,1,h+.1),Ue(c[0].x,c[0].y,h+.1),c[0]]:d(i):e==="tube4"?d(c[1]):u?[a,Ue(1.5,a.y,a.z),Ue(1.5,r.y+.35,r.z),Ue(r.x,r.y+.35,r.z),r]:[a,Ue(a.x,r.y+.35,a.z),Ue(r.x,r.y+.35,r.z),r])}var Gi=th,Em={clear:12902376,cyan:428212,red:11539476,violet:5183408,white:15330538,pink:14641816,murky:5592607};var zn=-6.2,ed={tex:"wood",tone:12158546,tile:5,rough:.6},fo={tex:"wood",tone:7031347,tile:5,rough:.7},Jb={tex:"plaster",tone:6261900,tile:7,rough:.95,bump:.8,round:0},po={rough:.55},td=[[5,791588,3359846,0,.12],[6.5,6969976,16751206,.5,.35],[8,15976864,16765088,3,.75],[10,11130606,16773336,5,1],[14.5,9685996,16774370,5,1],[16.5,14274478,16766874,4.2,.92],[18,15764044,16748362,2.4,.7],[19,9063010,16738874,.5,.35],[20.5,1055280,3359846,0,.12],[24,659488,3359846,0,.1]];function Am(n){let e=new dt;n.add(e);let t=(N,q,de,ve,ue,Le,Et=Jb)=>X(e,N,q,de,16777215,ve,ue,Le,Et);X(e,36,.2,21,16777215,0,zn-.1,5,{tex:"floor",tile:9,rough:.55,bump:1.4,round:0}),t(36,16,.3,0,1.6,-5.15),t(.3,16,21,17.15,1.6,5),t(36,16,.3,0,1.6,15.15),t(36,.2,21,0,9.5,5,{tex:"plaster",tone:14999248,tile:8,rough:1,round:0});let i={y0:-1.6,y1:6.2,z0:1.8,z1:10.2};t(.3,i.y0-zn+.2,21,-17.15,(i.y0+zn)/2,5),t(.3,9.6-i.y1,21,-17.15,(9.6+i.y1)/2,5),t(.3,i.y1-i.y0,i.z0+5.5,-17.15,(i.y0+i.y1)/2,(i.z0-5.5)/2),t(.3,i.y1-i.y0,15.5-i.z1,-17.15,(i.y0+i.y1)/2,(i.z1+15.5)/2);let s=(i.y0+i.y1)/2,r=(i.z0+i.z1)/2;for(let N of[i.y0,i.y1])X(e,.55,.32,i.z1-i.z0+.6,15854816,-17,N,r,po);for(let N of[i.z0,r,i.z1])X(e,N===r?.2:.5,i.y1-i.y0,N===r?.18:.32,15854816,-17,s,N,po);X(e,.18,.16,i.z1-i.z0,15854816,-17,s+1,r,po),X(e,1.1,.14,i.z1-i.z0+1,15854816,-16.5,i.y0-.1,r,po),ot(e,.42,.7,11884604,-16.4,i.y0+.32,3.1,20,{rough:.9}).rotation.x=0;for(let N=0;N<16;N++){let q=N*2.4;X(e,.12,1+N%4*.22,.03,N%3?5012803:7051855,-16.4+Math.cos(q)*.32,i.y0+1.1,3.1+Math.sin(q)*.32,{rough:.8}).rotation.set(Math.sin(q)*.55,q,-Math.cos(q)*.55)}let o=(N,q,de,ve,ue,Le,Et)=>{let Oe=new Ke(new di(N,q),de);return Oe.position.set(ve,ue,Le),Oe.rotation.y=Et,e.add(Oe),Oe},a=o(80,50,new Fn({toneMapped:!1}),-40,6,r,Math.PI/2),l=o(70,22,new Fn({map:Pn("town"),transparent:!0,toneMapped:!1}),-36,4,r,Math.PI/2),c=o(70,22,new Fn({map:Pn("townlights"),transparent:!0,opacity:0,toneMapped:!1}),-35.8,4,r,Math.PI/2);for(let[N,q,de,ve]of[[36,.12,0,-4.94],[36,.12,0,14.94],[.12,21,16.94,5],[.12,21,-16.94,5]])X(e,N,.6,q,15722971,de,zn+.3,ve,po);let h=(N,q,de,ve,ue=0)=>{let Le=new Ke(new di(N,q),new Fn({map:Pn("shadow"),transparent:!0,depthWrite:!1,opacity:.75}));Le.rotation.set(-Math.PI/2,0,ue),Le.position.set(de,zn+.02,ve),e.add(Le)};h(13,8,0,.2),h(9,6,-11,-.5,.45),h(9,5,11,-2.4,-.35);let u=(N,q,de,ve,ue=0)=>{let Le=new dt;return Le.position.set(q,de,ve),Le.rotation.y=ue,Le.userData.go=N,e.add(Le),Le},d=u("bench",0,0,0);X(d,9.6,.35,4.8,16777215,0,-2.53,.2,ed),X(d,7,.06,3.6,16777215,0,-2.33,.3,{tex:"rubber",tone:2841202,tile:2,rough:.9,round:.02});for(let N of[-4.3,4.3])for(let q of[-1.7,2.1])X(d,.45,3.5,.45,16777215,N,-4.45,q,fo);X(d,8.4,.25,.2,16777215,0,-5.2,-1.7,fo);for(let N of[-4.3,4.3])X(d,.2,.25,3.6,16777215,N,-5.2,.2,fo);ot(d,.28,.6,14837820,-4.1,-2.05,-1.1,22,{rough:.3}).rotation.x=0,X(d,1.3,.12,.8,9148319,4,-2.28,1.7,{metal:.7,rough:.4});for(let N=0;N<9;N++)ot(d,.05,.06,15265264,3.6+N%4*.25,-2.19,1.5+N%3*.2,8,{metal:.9,rough:.3}).rotation.x=.3*N;X(e,7,3.4,.14,16777215,0,5.2,-4.9,{tex:"wood",tone:11041100,tile:5});for(let N=-3.2;N<=3.2;N+=.4)for(let q=3.8;q<=6.7;q+=.4){let de=ot(e,.035,.02,3811352,N,q,-4.825,6);de.castShadow=!1}[[-2.6,14837820],[-1.9,16762941],[-1.2,4168664],[-.5,5012803]].forEach(([N,q])=>{X(e,.26,.95,.26,q,N,5.7,-4.65,{rough:.4}),ot(e,.05,1.2,13620954,N,4.7,-4.65,10,{metal:.9,rough:.3}).rotation.x=0});for(let N of[-1,1]){let q=X(e,.16,1.7,.14,N<0?12724269:11018792,.55+N*.17,5.1,-4.68,{rough:.5});q.rotation.z=N*.16}let p=new Ke(new Wn(.55,.09,10,30),ri(2106923,{rough:.6}));p.position.set(1.9,5,-4.65),p.castShadow=!0,e.add(p);let f=u("computer",-11,0,-.5,.45);X(f,6.4,.3,3.4,16777215,0,-2.9,0,ed);for(let N of[-2.9,2.9])X(f,.35,3.2,3,16777215,N,-4.6,0,fo);X(f,3.8,2.35,.2,1843493,0,-.9,-.6,{rough:.35});let _=new Ke(new di(3.5,2.05),new _n({color:0,emissive:16777215,emissiveMap:Pn("screen"),emissiveIntensity:.9,roughness:.25}));_.position.set(0,-.9,-.485),f.add(_),X(f,.4,.9,.3,1843493,0,-2.3,-.7,{rough:.4}),X(f,1.5,.08,.9,1843493,0,-2.71,-.7,{rough:.4}),X(f,2.6,.1,.8,14209990,0,-2.7,.8,{rough:.6});for(let N=0;N<4;N++)for(let q=0;q<13;q++)X(f,.15,.05,.13,16052714,-1.14+q*.19,-2.63,.53+N*.18,{rough:.5,round:.015});X(f,.36,.14,.55,16052714,1.8,-2.68,.8,{rough:.4,round:.06});let x=new dt;x.position.set(-6.9,zn,-2.6),x.rotation.y=-.6,e.add(x),X(x,2,.35,2,3493980,0,2.6,0,{rough:.95,round:.15}),X(x,1.8,2,.3,3493980,0,4,-.95,{rough:.95,round:.13}),ot(x,.12,2,9148319,0,1.5,0,14,{metal:.8,rough:.3}).rotation.x=0;for(let N=0;N<5;N++){let q=X(x,1.2,.14,.2,2106923,Math.cos(N*1.257)*.6,.45,Math.sin(N*1.257)*.6);q.rotation.y=-N*1.257}let m=u("shelf",11,0,-2.4,-.35);for(let N of[-5.6,-2.2,1.2])X(m,6.4,.25,2.6,16777215,0,N,0,ed);for(let N of[-3.2,3.2])for(let q of[-1.15,1.15])X(m,.28,8.4,.28,16777215,N,-2,q,fo);X(m,6.4,.2,.1,16777215,0,2,-1.2,fo);let y=u("door",16.95,zn,7.5);X(y,.24,11,5.6,15722971,0,5.5,0,po),X(y,.34,10.4,4.6,16777215,0,5.2,0,{tex:"wood",tone:9060140,tile:6,rough:.5});for(let N of[2.1,4.1])X(y,.4,1.5,3.4,16777215,0,N,0,{tex:"wood",tone:7943460,tile:6,rough:.5});let E=X(y,.4,3,3,10470604,0,7.8,0,{rough:.25,emissive:10470604,emissiveIntensity:.4});ot(y,.18,.3,14263600,-.35,4.9,1.8,18,{metal:.9,rough:.25}).rotation.set(0,0,Math.PI/2),X(e,3.4,.08,4.6,4604474,14.6,zn+.04,7.5,{rough:1});let w=(N,q,de=3.4,ve=4.65)=>{X(e,de+.24,ve+.24,.1,2106923,q,3,14.94);let ue=o(de,ve,new _n({map:Pn(N),roughness:.9}),q,3,14.87,Math.PI);ue.receiveShadow=!0};w("poster1",-6.5),w("poster2",-1.4);for(let N=0;N<12;N++)X(e,.28,2.6,.5,15657178,4+N*.36,zn+1.7,14.6,{rough:.4,round:.1});for(let[N,q,de,ve]of[[-14.6,.9,13.2,1.8],[-14.4,2.45,13.3,1.3],[-12.4,.7,13.5,1.4]])X(e,ve*1.1,ve,ve,16777215,N,zn+q,de,{tex:"card",tile:2,rough:.95,round:.03}),X(e,.3,ve+.01,ve+.01,14203274,N,zn+q,de,{round:.03});let T=new dt;T.position.set(6.2,5.9,-4.9),e.add(T),ot(T,1.25,.24,2106923,0,0,0,48,{rough:.35});let M=new Ke(new qo(1.1,48),new _n({map:Pn("clock"),roughness:.6}));M.position.z=.125,T.add(M);let g=(N,q,de,ve)=>{let ue=new dt;return ue.name="keep",ue.position.z=ve,X(ue,q,N,.02,de,0,N/2-.1,0),T.add(ue),ue},S=g(.68,.09,2106923,.15),L=g(.98,.06,2106923,.18);ot(T,.07,.05,14837820,0,0,.2,14);let R=(N,q,de,ve,ue,Le=0,Et=0,Oe=.06)=>{let Qe=new Ke(new di(.8,.8),new _n({map:Pn("note"),roughness:.9,side:ni}));return Qe.position.set(de,ve,ue),Qe.rotation.set(Le,Et,Oe),Qe.userData.go=`note:${N}`,Qe.receiveShadow=!0,q.add(Qe),Qe},F=[R("toolwall",e,2.85,6.2,-4.8),R("window",e,-16.9,.5,11.2,0,Math.PI/2),R("poster",e,-8.55,1.3,14.85,0,Math.PI,-.1),R("door",e,16.96,zn+6.5,4.1,0,-Math.PI/2)];R("monitor",f,1.62,.1,-.47),R("desk",f,3.1,-4.3,.6,0,Math.PI/2,-.08),R("bench",d,-4.2,-2.33,1.4,-Math.PI/2,0,.3),R("shelf",m,-2.3,.72,1.32);for(let N of[d,f,m,y,e])nh(N);let G=new ir(16774886,8020552,.9);n.add(G);let D=new rr(16777215,4);D.castShadow=!0,Object.assign(D.shadow.camera,{left:-20,right:20,top:16,bottom:-16,near:1,far:90}),D.shadow.normalBias=.05,D.shadow.bias=-4e-4,n.add(D,D.target),D.target.position.set(-5,-3,5);let z=new na(16769716,1,40,.72,.55,1.6);z.position.set(2.2,8,8.5),z.target.position.set(0,-.8,0),z.castShadow=!0,z.shadow.normalBias=.03,z.shadow.bias=-5e-4,Object.assign(z.shadow.camera,{near:2,far:24}),n.add(z,z.target);let $=[];for(let N of[-9.5,9.5]){let q=new Ni(16769200,1,34,1.7);q.position.set(N,7.2,5),n.add(q),ot(e,.03,1.4,2106923,N,8.8,5,8).rotation.x=0;let de=new Ke(new Yo(1.3,.9,32,1,!0),ri(3103317,{rough:.4,metal:.3,side:ni}));de.position.set(N,7.9,5),e.add(de);let ve=new Ke(new jo(.3,18,12),new _n({color:16777215,emissive:16769200}));ve.position.set(N,7.6,5),e.add(ve),$.push([q,ve])}let J=new Ni(7321318,5,11,1.6);J.position.set(-10,-.6,1.6),n.add(J);let V=.4,ee=9,Z=1,te=1,Te=new ze,Re=new ze;function et(){let N=Math.max(1,td.findIndex(([qt])=>qt>=ee)),[q,de,ve,ue,Le]=td[N-1],[Et,Oe,Qe,At,tt]=td[N],Lt=Math.min(1,Math.max(0,(ee-q)/(Et-q))),Pt=(qt,Vt)=>qt+(Vt-qt)*Lt;a.material.color.copy(Te.set(de)).lerp(Re.set(Oe),Lt).multiplyScalar(te);let Kt=Pt(Le,tt);l.material.color.setScalar((.25+Kt*.75)*te),c.material.opacity=Math.max(0,1-Kt*2.2),D.color.copy(Te.set(ve)).lerp(Re.set(Qe),Lt),D.intensity=Pt(ue,At)*V;let Rt=(ee-13.5)/6;D.position.copy(D.target.position).add(new P(-34,Math.max(6,25-Math.abs(Rt)*17),-Rt*16)),G.intensity=(.12+Kt*.75+Z*.3)*V,n.environmentIntensity=(.05+Kt*.2+Z*.12)*V,z.intensity=175*Z*V,E.material.emissiveIntensity=.45*Kt*V,_.material.emissiveIntensity=.36;for(let[qt,Vt]of $)qt.intensity=48*Z*V,Vt.material.emissiveIntensity=.05+1.5*Z;J.intensity=(7+9*(1-Z))*V}return et(),{bench:d,desk:f,shelf:m,door:y,targets:[f,d,m,y,...F],setClock(N,q=N){ee=N,S.rotation.z=-(q/12)*Math.PI*2,L.rotation.z=-q*Math.PI*2,et()},setOutside(N){te=N,et()},setLamps(N){Z=N,et()},setShadows(N){for(let q of[D,z])q.shadow.mapSize.set(N,N),q.shadow.map?.dispose(),q.shadow.map=null}}}var rh=13208931,Kb=12079919,Cm=50,Rm=Math.tan(Cm*Math.PI/360),Hi={x:1.12,y:-1.12,z:-3};function Pm({box:n,disc:e,drawItem:t,still:i,reflections:s}){let r=new Qi;r.environment=s,r.environmentIntensity=.1;let o=new an(Cm,1,.1,20);r.add(new ir(16774109,9075304,.6));let a=new rr(16773332,.88);a.position.set(2,5,3),r.add(a);function l(T,M){let g=new dt;n(g,.46,.4,1.7,Kb,0,0,1.3,{rough:.95,round:.14}),n(g,.52,.46,.14,15328472,0,0,.45,{rough:.9,round:.06}),n(g,.28,.22,.34,rh,0,0,.28,{round:.1}),n(g,.45,.2,.52,rh,0,0,-.06,{round:.085});let S=(L,R,F,G,D,z,$,J=M)=>{let V=new dt;V.position.set(L,R,F),V.rotation.set(-J,G,0),n(V,D,D*1.1,z+.04,rh,0,0,-z/2,{round:D*.45});let ee=new dt;ee.position.z=-z+.02,ee.rotation.x=-J,n(ee,D*.92,D,$+.04,rh,0,0,-$/2,{round:D*.42}),n(ee,D*.6,.02,$*.42,14725270,0,D*.48,-$*.72,{rough:.35,round:.008}),V.add(ee),g.add(V)};return[.24,.28,.27,.21].forEach((L,R)=>S(T*(-.174+R*.116),.02,-.29,T*(.07-R*.05),.098,L,L*.8)),S(T*-.2,.02,.06,T*.75,.12,.24,.17,.08),g.rotation.set(.5,T*.2,T*.42),g}let c={driver(T){return e(T,.09,.55,16762941,0,-.16,-.4,8),e(T,.03,.85,14015970,0,-.16,-1.05,6),[0,-.16,-1.48]},can(T){let M=e(T,.17,.75,4168664,0,.1,-.5,12);M.rotation.x=0;let g=e(T,.11,.14,15328472,0,.53,-.5,10);return g.rotation.x=0,e(T,.02,.45,14837820,0,.55,-.8,6),[0,.55,-1.05]},plug(T){return n(T,.26,.2,.3,15328472,0,-.04,-.62),e(T,.05,.9,1777700,0,-.14,-.1,6),[0,-.04,-.8]},paste(T){return e(T,.08,.6,16053488,0,-.1,-.55,8),e(T,.03,.2,9148319,0,-.1,-.94,6),[0,-.1,-1.05]},bottle(T){let M=e(T,.17,.5,16054007,0,.05,-.55,14);M.rotation.x=0;let g=e(T,.05,.4,14837820,0,.42,-.72,8);return g.rotation.x=.7,[0,.6,-.95]},item(T,M){let g=new dt;t(g,M);let S=new Vn().setFromObject(g),L=S.getSize(new P),R=1.05/Math.max(L.x,L.y,L.z);g.scale.setScalar(R),g.position.copy(S.getCenter(new P).multiplyScalar(-R));let F=new dt;return F.position.set(-.1,.3,-.6),F.rotation.set(-.35,.3,0),F.add(g),T.add(F),[-.1,.3,-.6]}},h,u,d,p=new P,f=null,_=T=>{T&&(r.remove(T),T.traverse(M=>{M.geometry?.userData.shared||M.geometry?.dispose(),M.material?.userData.shared||M.material?.dispose()}))};function x(T,M){let g=`${T}:${M||""}`;if(g===f)return;f=g;let S=h?.position.clone();_(h),h=l(1,T==="none"?.28:T==="item"?.5:1.15),h.position.copy(S||new P(Hi.x,-2.4,Hi.z)),d=new dt,h.add(d),p=new P(...T==="none"?[0,0,-.75]:c[T](d,M)),r.add(h)}u=l(-1,.28),u.position.set(-Hi.x,-2.4,Hi.z),r.add(u),x("none");let m=null,y=0,E={x:0,y:0},w=new P;return{scene:r,camera:o,setTool:x,follow(T){E=T},reach(T,M){m=T,y=M},update(T,{walking:M,stride:g,turning:S,low:L}){let{aspect:R}=o,F=Math.min(L?1.3:Hi.x,R*.95),G=L?-1.42:Hi.y,D=i?0:M,z=1-Math.exp(-T*(m?18:9));if(m){let $=p.clone().applyEuler(h.rotation),J=-(Hi.z+$.z);w.set(m.x*Rm*R*J-$.x,m.y*Rm*J-$.y,Hi.z),y-=T,y<=0&&(m=null)}else w.set(F+E.x*.12+Math.sin(g)*.04*D,G+E.y*.08+Math.abs(Math.sin(g))*.07*D,Hi.z+Math.sin(g)*.16*D);h.position.lerp(w,z),w.set(-F+E.x*.12+Math.sin(g)*.04*D,G+E.y*.08+Math.abs(Math.cos(g))*.07*D,Hi.z-Math.sin(g)*.16*D),u.position.lerp(w,1-Math.exp(-T*9));for(let $ of d.children)S&&!i&&$.rotation.x>1&&($.rotation.y+=T*14)}}}var Da=16762941,Ti=matchMedia("(prefers-reduced-motion: reduce)").matches;function Im(n,{onAct:e,onMiss:t,onHover:i,onGo:s,onLook:r,onPause:o,onFrame:a}){let l=new Bc({canvas:n,antialias:!0,powerPreference:"high-performance"});l.shadowMap.enabled=!0,l.shadowMap.autoUpdate=!1,l.toneMapping=lr,l.toneMappingExposure=1.95,l.autoClear=!1;let c=new Qi,h=new an(62,1,.1,160),u=new Vc(h,n);Object.assign(u,{enablePan:!1,minDistance:4.5,maxDistance:13.5,minAzimuthAngle:-1.1,maxAzimuthAngle:1.1,minPolarAngle:.7,maxPolarAngle:1.9,enableDamping:!0});let d=new so(l).fromScene(new Wc).texture;c.environment=d;let p=Am(c),f=2,_=new dt;p.shelf.add(_);let x=new dt;c.add(x);let m=new dt;m.userData.go="bench",m.position.y=.52,c.add(m);let y=[],E=[],w=[],T={},M=[],g=[];function S(U,se,Pe,Be,Ce,lt,fn){let jt=new Ke(new Rn(Ce,lt,fn));jt.position.set(se,Pe,Be),jt.visible=!1,jt.userData.target=U,m.add(jt),y.push(jt)}let L=new Ni(16777215,0,5,1.6);L.position.set(.9,.7,.5),c.add(L);let R=U=>U.traverse(se=>{se.geometry?.userData.shared||se.geometry?.dispose(),se.material?.userData.shared||se.material?.dispose()}),F=(U,se)=>U&&se&&U.kind===se.kind&&U.slot===se.slot&&U.i===se.i;function G(U,se,Pe,Be){if(R(m),m.clear(),y=[],E=[],w=[],T={},M=[],f=2,L.intensity=0,!U)return;let Ce=(Ee,Xe,ct)=>se.find(gt=>gt.kind===Ee&&gt.slot===Xe&&(ct===void 0||gt.i===ct)),lt=(Ee,Xe)=>{Ee.material.userData.shared&&(Ee.material=Ee.material.clone(),Ee.material.userData={}),Ee.material.emissive.set(Da),Ee.userData.strong=F(Xe,Be),E.push(Ee)},fn=(Ee,Xe)=>Ee.traverse(ct=>{ct.material?.emissive&&lt(ct,Xe)}),jt=(Ee,Xe)=>(qn[Ee]&&Xe.position.set(...qn[Ee].at),Xe.userData.slot=Ee,T[Ee]=Xe,m.add(Xe),Xe),Yn=(Ee,Xe,ct,gt,v,I,W)=>{let O=X(m,Xe,ct,gt,Da,v,I,W,{transparent:!0,opacity:.35,depthWrite:!1});O.castShadow=!1,lt(O,Ee),S(Ee,v,I,W,Math.max(Xe,.4),Math.max(ct,.4),gt+.1)},Ft=(Ee,Xe,ct)=>bm(Ee,ct).forEach(([gt,v,I],W)=>{let O=Xe[W],B=Ee==="cooler"&&W>=4,ce=new dt;if(ce.position.set(gt,v,I+(O?0:B?.07:.13)),B){ot(ce,.13,.17,13226454,0,0,0,12,{metal:.9,rough:.25});for(let he=0;he<6;he++){let Me=X(ce,.02,.28,.1,5858155,0,0,0,{round:0});Me.rotation.z=he*Math.PI/6}}else{ot(ce,.09,.06,14673384,0,0,0,14,{metal:.9,rough:.25});let he=X(ce,.12,.026,.02,2106923,0,0,.03);he.rotation.z=O?.7:0,ot(ce,.035,.16,11450559,0,0,-.08,8,{metal:.9,rough:.3})}ce.userData.screw=`${Ee}${W}`,m.add(ce);let be=Ce("screw",Ee,W);if(be){let he=new Ke(new Wn(.19,.03,8,28),new _n({color:2759680,toneMapped:!1}));he.userData.bright=3.2,he.position.z=.06,ce.add(he),lt(he,be),S(be,gt,v,I+.1,.42,.42,.42)}B&&!O&&U.coolant.level&&oi(gt,v-.1,I)}),oi=(Ee,Xe,ct)=>{for(let v=0;v<4;v++){let I=ot(m,.035+v*.006,.05,In(),Ee+v%2*.02,Xe-v*.2-v*v*.03,ct,10,{rough:.1});I.rotation.x=0}let gt=ot(m,.34,.015,In(),Ee,-2.6,.5,20,{rough:.08});gt.rotation.x=0,gt.scale.x=1.5},In=()=>Em[U.coolant.murky?"murky":U.coolant.color];for(let Ee of["case",...Object.keys(qn)]){let Xe=U.parts[Ee],ct=le[Xe?.id],gt=qn[Ee]||{at:[0,0,0],size:[5.1,5.3,2.26]},{at:v,size:I,mid:W=[0,0,0]}=gt;if(Ee==="panel"?U.panel.on:Xe){let O=jt(Ee,Ee==="panel"?dr("panel",U.parts.case.id):dr(Ee,Xe.id,Xe.at));Ee==="panel"?Ft("panel",U.panel.screws):Ee!=="case"&&Ft(Ee,Xe.screws,Xe);let B=Ce("part",Ee);if(B)if(fn(O,B),ct?.rad&&ct.type==="cooler")S(B,v[0],v[1],v[2]+.35,1,1,.8);else{let ce=new Vn().setFromObject(O),be=ce.getCenter(new P).sub(m.position),he=ce.getSize(new P);S(B,be.x,be.y,be.z,Math.max(he.x,.3),Math.max(he.y,.3),he.z)}}for(let O of se){if(O.kind!=="slot"||O.slot!==Ee)continue;if(Ee==="cooler"&&/radiator (at the top|at the front)$/.exec(O.label)){let ce=vm(O.rad,["top","front"][O.i]);Yn(O,...ce.size,ce.x,ce.y,ce.z)}else Yn(O,...I,v[0]+W[0],v[1]+W[1],v[2]+W[2])}}let[Mn,Xi,pi]=qn.cpu.at;U.paste&&!U.parts.cooler&&ot(m,.13,.03,14014678,Mn,Xi,pi+.08,12,{rough:.4});let go=Ce("paste","cpu");go&&(lt(X(m,.42,.42,.04,Da,Mn,Xi,pi+.09),go),S(go,Mn,Xi,pi+.15,.8,.8,.4));let ls=le[U.parts.sleeves?.id],xo=le[U.parts.psu?.id]?.grade==="bare";for(let Ee of $i(U)){let Xe=Ce("cable",Ee);if(!U.cables[Ee]&&!Xe)continue;let ct=Zn[Ee].tube,gt=ct?Tm(U,Ee):new ns(wm(U,Ee)),v=(O,B,ce={},be=0,he=0)=>{let Me=new Ke(new Ss(gt,ct?90:40,O,10),ri(B,ce));return Me.position.set(be,he,-be),Me.castShadow=Me.receiveShadow=!ce.transparent,m.add(Me),Me};if(Xe)v(.06,Da,{transparent:!0,opacity:.25});else if(ct)U.coolant.level&&v(["white","pink"].includes(U.coolant.color)?.085:.066,In(),{rough:.15,emissive:In(),emissiveIntensity:.08}),v(.09,15398650,{transparent:!0,opacity:.22,rough:.04,depthWrite:!1});else if(Ee==="fan")v(.025,1777700,{rough:.8});else if(ls)for(let O=0;O<6;O++){let B=v(.024,ls.color,{rough:.9},O%3*.05-.05,Math.floor(O/3)*.052-.026);ls.lit&&(B.material.dispose(),B.material=new Fn,B.name="lamp",B.userData.slot="sleeves")}else xo?[14201132,11740702,1777443,14250027].forEach((O,B)=>v(.026,O,{rough:.7},B%2*.05-.025,Math.floor(B/2)*.05-.025)):v(.065,1382427,{rough:.8});let I=gt.getPointAt(1);if(ct&&!Xe)continue;let W=X(m,Ee==="main"?.14:.2,Ee==="main"?.55:.14,.18,ls?ls.color:xo?15328472:1382427,I.x,I.y,I.z);Xe&&(lt(W,Xe),S(Xe,I.x,I.y,I.z+.1,.6,.6,.6))}for(let Ee of se){let Xe=(ct,gt,v,I,W,O,B=.6)=>{lt(X(m,I,W,O,Da,ct,gt,v),Ee),S(Ee,ct,gt,v,Math.max(I,B),Math.max(W,B),Math.max(O,B))};if(Ee.kind==="cable"&&Ee.slot.startsWith("led-")){let ct=Ee.slot.slice(4),[gt,v,I]=qn[ct].at;ct==="strip2"?Xe(gt-.14,v-2.2,I,.2,.2,.2):ct.startsWith("strip")?Xe(gt-(ct==="strip3"?1.6:2.15),v+(ct==="strip3"?.14:-.14),I,.2,.2,.2):Xe(gt-.2,v+(ct==="fan3"?-.2:0),I+.6,.18,.18,.18)}Ee.kind==="tie"&&Xe(.95,-.55,.25,.3,.1,.3,.8),Ee.kind==="fill"&&Xe(Gi.x,Gi.y+.72,Gi.z,.3,.1,.3,.9),Ee.kind==="drain"&&Xe(Gi.x,Gi.y-.75,Gi.z+.5,.2,.2,.12,.9)}if(U.tidy)for(let Ee of[.6])X(m,.2,.06,.2,724238,.54,Ee+.6,-.8,{round:.02});if(le[U.parts.cooler?.id]?.loop&&U.coolant.level){let Ee=1.06*U.coolant.level/ps,Xe=ot(m,.29,Ee,In(),Gi.x,Gi.y-.5+Ee/2,Gi.z,24,{rough:.1,emissive:In(),emissiveIntensity:.07,transparent:U.coolant.color==="clear",opacity:.6});Xe.rotation.x=0}U.dust.forEach((Ee,Xe)=>{if(!Ee||!U.parts.case)return;let[ct,gt,v]=ym[Xe],I=new dt;I.position.set(ct,gt,v);let W=Ce("dust",null,Xe);for(let[O,B,ce]of[[0,0,.17],[.18,.05,.12],[-.16,.04,.13],[.04,.14,.1]]){let be=new Ke(new Ko(ce,1),ri(10129796,{rough:1,flatShading:!0}));be.scale.y=.75,be.castShadow=!0,be.position.set(O,B,0),I.add(be),W&&(lt(be,W),be.userData.dim=.35)}m.add(I),W&&S(W,ct,gt,v,.75,.6,.6)}),U.parts.board&&["cpu","dram","vga","boot"].forEach((Ee,Xe)=>{let ct=Pe===Ee||Pe==="all",gt=["ok","heat","trip","leak"].includes(Pe)||["cpu","dram","vga","boot"].indexOf(Pe)>Xe,v=ct?16730942:gt?4444540:3752778;X(m,.09,.09,.06,v,.19,.42-Xe*.14,wi+.1,ct||gt?{emissive:v,emissiveIntensity:1.6}:{})});for(let Ee of se)console.assert(y.some(Xe=>F(Xe.userData.target,Ee)),`Nothing to click for: ${Ee.label}`);U.on&&m.traverse(Ee=>{Ee.name==="rotor"&&w.push(Ee)}),z(U)}let D=["rainbow","comet","starry"];function z(U){let{lit:se,over:Pe}=Ai(U),{color:Be,effect:Ce,fault:lt}=U.glow,fn=U.on&&Be!=="Off",jt=Ft=>{for(;Ft&&Ft.userData.slot===void 0;)Ft=Ft.parent;return Ft?.userData.slot},Yn=0;m.traverse(Ft=>{if(Ft.name!=="lamp")return;let oi=jt(Ft);if(Ft.material=Ft.material.userData.shared?Ft.material.clone():Ft.material,Ft.material.userData={},!fn||!se.includes(oi)){Ft.material.color.set(1053461);return}let In=le[U.parts[oi].id],Mn=lt==="odd"&&oi==="strip2"?"odd":lt==="half"&&oi.startsWith("strip")?"half":Ce;In.plug===12&&D.includes(Mn)&&(Mn=Mn==="rainbow"?"cycle":"static"),Ft.userData.dots&&Mn==="rainbow"&&(Mn="dots");let Xi={rainbow:"rainbow",comet:"comet",starry:"stars",half:"half"}[Mn];Xi&&(Ft.material.map=Pn(Xi)),M.push({m:Ft.material,mode:Mn,nth:Yn++,weak:Pe&&oi===se.filter(pi=>U.cables[ai(pi)]).at(-1)})}),$.set(hs[Be]),J=U.on?ee(U):0,M.length&&(L.color.copy($),L.intensity=2.8)}let $=new ze,J=0,V=new ze,ee=U=>Math.min(1,Math.max(0,(U.heat-40)/45)),Z=U=>Math.min(4,Math.max(1.5,1.2/(.2126*U.r+.7152*U.g+.0722*U.b+.001)));function te(U){if(!M.length)return;let se=Ti?0:U/1e3;Pn("rainbow").offset.x=-se/5,Pn("half").offset.x=0,Pn("comet").offset.x=-se/1.5,Pn("stars").offset.x=Math.floor(se*1.2)*.13;for(let{m:Pe,mode:Be,nth:Ce,weak:lt}of M){let fn=1;Be==="rainbow"||Be==="half"?V.set(16777215):Be==="cycle"?V.setHSL(se/12%1,1,.55):Be==="odd"?V.setHSL((se/2.3+.4)%1,1,.55):Be==="dots"?V.setHSL((se/5+Ce/10)%1,1,.55):Be==="heat"?V.setHSL(.36*(1-J),1,.5):(V.copy($),Be==="breathing"&&(fn=Ti?1:.2+.8*(.5-.5*Math.cos(se*Math.PI/2)))),lt&&(fn*=Ti?.3:.15+.25*Math.abs(Math.sin(se*9)*Math.sin(se*2.3))),Pe.color.copy(V).multiplyScalar(Z(V)*fn),Ce===0&&(L.color.copy(Be==="rainbow"?V.setHSL(se/5%1,.8,.6):V),L.intensity=2.8*fn)}}function Te(U,se){let Pe=T[U];!Pe||Ti||(se&&(m.remove(Pe),Pe.position.add(m.position),c.add(Pe),Pe.traverse(Be=>{Be.material?.userData.shared||Be.material?.emissive?.set(0)})),g.push({g:Pe,out:se,from:Pe.position.clone(),t:0}))}function Re({pcs:U,boxes:se}){f=2,R(_),_.clear(),Oe=se>0,U.forEach(({id:Pe,box:Be},Ce)=>{let lt=new dt;lt.userData.go=`job:${Pe}`,Be?lt.add(dr("shelf",Be)):X(lt,4.4,4.6,2.6,16777215,0,-.45,0,{tex:"card",tile:2,rough:.95,round:.05}),lt.scale.setScalar(.5),lt.position.set(Ce%2?1.6:-1.6,[-.64,-4.04,2.76][Math.floor(Ce/2)],0),_.add(lt)}),R(x),x.clear();for(let Pe=0;Pe<Math.min(se,6);Pe++){let Be=5.9+Pe%2*1.5,Ce=zn+.6+Math.floor(Pe/2)*1.15;X(x,1.4,1.1,1.3,16777215,Be,Ce,4,{tex:"card",tile:1.6,rough:.95,round:.03}),X(x,.25,1.12,1.32,14203274,Be,Ce,4,{round:.03})}}let et=zn+8.3,N=9,q={x:0,z:11,yaw:0,pitch:-.16},de={bench:{x:0,z:7.4,yaw:0,pitch:-.26},desk:{x:-8.4,z:4.9,yaw:.45,pitch:-.22}},ve=[[-4.8,4.8,-2.2,2.6],[-14.6,-7.6,-3.6,2.4],[7.6,14.6,-5,.2]],ue=[5.2,8.2,3.3,4.7],Le=1.1,Et=11,Oe=!1,Qe=new Set,At={x:0,y:0},tt=0,Lt=0,Pt=(U,se)=>U<-15.8||U>15.6||se<-3.6||se>13.6||[...ve,...Oe?[ue]:[]].some(([Pe,Be,Ce,lt])=>U>Pe-Le&&U<Be+Le&&se>Ce-Le&&se<lt+Le),Kt=()=>new P(-Math.sin(q.yaw)*Math.cos(q.pitch),Math.sin(q.pitch),-Math.cos(q.yaw)*Math.cos(q.pitch)),Rt=()=>new P(q.x,et+(Ti?0:Math.abs(Math.sin(tt))*.14*Lt),q.z);function qt(U,se){q.yaw-=U,q.pitch=Math.max(-1.2,Math.min(1.1,q.pitch-se))}function Vt(U){let se=(...In)=>In.some(Mn=>Qe.has(Mn))?1:0;qt((se("ArrowRight")-se("ArrowLeft"))*U*2,0);let Pe=se("KeyW","ArrowUp")-se("KeyS","ArrowDown")-At.y,Be=se("KeyD")-se("KeyA")+At.x,Ce=Math.hypot(Pe,Be);Ce>1&&(Pe/=Ce,Be/=Ce);let lt=(-Math.sin(q.yaw)*Pe+Math.cos(q.yaw)*Be)*N*U,fn=(-Math.cos(q.yaw)*Pe-Math.sin(q.yaw)*Be)*N*U,{x:jt,z:Yn}=q,Ft=Pt(jt,Yn);(Ft||!Pt(jt+lt,Yn))&&(q.x+=lt),(Ft||!Pt(q.x,Yn+fn))&&(q.z+=fn);let oi=Math.hypot(q.x-jt,q.z-Yn)/(N*U||1);Lt+=(Math.min(oi,1)-Lt)*Math.min(U*10,1),tt+=U*9*Lt}let vn={bench:[[1.9,1.9,11.2],[0,.42,0]],desk:[[-8.6,.2,5],[-11,-.9,-.8]],door:[[13.4,2.1,9.6],[-5,-.6,.6]],title:[[7.8,2,11.2],[-2.2,.7,0]]},mt="room",vt=null;function k(U,se){if(mt===U&&!se)return;mt=U;let Pe,Be;U==="room"?(tt=0,Lt=0,Pe=Rt(),Be=Pe.clone().add(Kt().multiplyScalar(8))):(Object.assign(q,de[U]||{x:12.6,z:7.5,yaw:1.15,pitch:-.1}),[Pe,Be]=vn[U].map(Ce=>new P(...Ce)),Pe.sub(Be).multiplyScalar(Math.min(Math.max(1,1.05/h.aspect),1.8)).add(Be)),Qe.clear(),u.enabled=!1,r(null),H=null,vt={p0:h.position.clone(),t0:u.target.clone(),f0:h.fov,p:Pe,t:Be,f:U==="room"?h.aspect<.8?76:62:U==="door"||U==="title"?55:42,k:se||Ti?1:0}}function bn(){let{clientWidth:U,clientHeight:se}=n.parentElement;l.setSize(U,se,!1),Ge.setPixelRatio(l.getPixelRatio()),Ge.setSize(U,se),h.aspect=U/se,pe.camera.aspect=U/se,pe.camera.updateProjectionMatrix(),k(mt,!0)}new ResizeObserver(bn).observe(n.parentElement);let Ct=new sa,Dt={screw:0,cable:0,dust:0,paste:1,fill:1,drain:1,tie:1,slot:2,part:3};function ge(U,se){let Pe=n.getBoundingClientRect();return{x:(U-Pe.left)/Pe.width*2-1,y:1-(se-Pe.top)/Pe.height*2}}let Yt=U=>Ct.setFromCamera(new me(...Object.values(ge(U.clientX,U.clientY))),h),We=(U,se)=>{for(;U&&U.userData[se]===void 0;)U=U.parent;return U?.userData[se]};function Ye(U){return Yt(U),Ct.intersectObjects(y,!1).sort((se,Pe)=>Dt[se.object.userData.target.kind]-Dt[Pe.object.userData.target.kind]||se.distance-Pe.distance)[0]?.object.userData.target}function A(U){return Yt(U),We(Ct.intersectObject(m,!0).find(se=>se.object.visible)?.object,"slot")}function b(U,se=Et){Ct.setFromCamera(new me(U.x,U.y),h);let Pe=Ct.intersectObjects([...p.targets,m],!0).find(Be=>Be.object.visible);return Pe&&Pe.distance<se?We(Pe.object,"go"):null}let H=null;function oe(){mt==="room"&&!vt&&H&&s(H)}let Q=()=>document.pointerLockElement===n;function xe(U){Promise.resolve(n.requestPointerLock?.()).catch(U||(()=>{}))}let ye=!1;function j(){Q()&&(ye=!0,document.exitPointerLock())}document.addEventListener("pointerlockchange",()=>{Q()||(!ye&&!_e()&&o(),ye=!1)});let K=1,_e=()=>mt!=="room"||document.querySelector("dialog[open]");addEventListener("keydown",U=>{_e()||U.ctrlKey||U.metaKey||U.altKey||!/^(Key[WASD]|Arrow\w+)$/.test(U.code)||(U.preventDefault(),Qe.add(U.code))}),addEventListener("keyup",U=>Qe.delete(U.code)),addEventListener("blur",()=>Qe.clear());let Ie=["screw","fill"],C=null,Y=null;function ae(U,se,Pe){C={target:U,x:se,y:Pe,k:0}}function fe(){C=null,i(null)}n.addEventListener("pointerdown",U=>{if(Y={x:U.clientX,y:U.clientY,lastX:U.clientX,lastY:U.clientY},mt==="room"&&!Q()&&n.setPointerCapture(U.pointerId),mt!=="bench")return;let se=Ye(U);Ie.includes(se?.kind)&&(u.enabled=!1,Y=null,ae(se,U.clientX,U.clientY))}),addEventListener("pointerup",U=>{if(C&&fe(),vt||(u.enabled=mt==="bench"),!Y||U.target!==n){Y=null;return}let se=Math.hypot(U.clientX-Y.x,U.clientY-Y.y);if(Y=null,se>7)return;if(mt==="room"){if(U.pointerType==="touch"){let Be=ge(U.clientX,U.clientY),Ce=b(Be)||b(Be,1/0)&&"far";Ce&&s(Ce)}else Q()?oe():xe(oe);return}if(mt!=="bench")return;let Pe=Ye(U);if(Pe&&!Ie.includes(Pe.kind))e(Pe);else if(!Pe){let Be=A(U);Be&&t(Be)}}),addEventListener("pointercancel",()=>{Y=null,C&&fe(),vt||(u.enabled=mt==="bench")}),n.addEventListener("pointermove",U=>{if(mt==="room"){Q()?qt(U.movementX*.0024*K,U.movementY*.0024*K):Y&&(qt((Y.lastX-U.clientX)*.005,(Y.lastY-U.clientY)*.005),Y.lastX=U.clientX,Y.lastY=U.clientY),n.style.cursor="";return}if(mt!=="bench"||(pe.follow(ge(U.clientX,U.clientY)),C||U.buttons||U.pointerType==="touch"))return;let se=Ye(U),Pe=se?null:A(U);n.style.cursor=se?"pointer":"grab",i(se||Pe?{target:se,slot:Pe,x:U.clientX,y:U.clientY}:null)}),n.addEventListener("pointerleave",()=>{C||i(null)});let pe=Pm({box:X,disc:ot,still:Ti,drawItem:Sm,reflections:d}),Se=!1,Ge=new qc(l,new Qt(1,1,{type:ln,samples:4})),re=new Ra(pe.scene,pe.camera);re.clear=!1,re.clearDepth=!0;let nt=new co(new me(256,256),.4,.5,1.05);for(let U of[new Ra(c,h),re,nt,new Yc])Ge.addPass(U);let De=0,we=.6,it=performance.now();return l.setAnimationLoop(U=>{let se=Math.min((U-it)/1e3,.1);if(it=U,a(se),C){C.k+=se/we,i({target:C.target,x:C.x,y:C.y,progress:Math.min(C.k,1)});let Ce=m.children.find(lt=>lt.userData.screw===`${C.target.slot}${C.target.i}`);if(Ce&&!Ti&&(Ce.rotation.z+=se*14),pe.reach(ge(C.x,C.y),.12),C.k>=1){let lt=C.target;C=null,i(null),e(lt)}}let Pe=Ti?.2:.15+.1*Math.sin(U/220);for(let Ce of E)Ce.material.emissiveIntensity=Ce.userData.strong?.6:Pe*(Ce.userData.dim??Ce.userData.bright??1);if(!Ti)for(let Ce of w)Ce.rotation.z+=se*16;g.length&&(f=2);for(let Ce of[...g]){Ce.t=Math.min(Ce.t+se/.28,1);let lt=Ce.out?Ce.t**2:(1-Ce.t)**2;Ce.g.position.set(Ce.from.x,Ce.from.y+lt*.6,Ce.from.z+lt*4),Ce.t===1&&(g.splice(g.indexOf(Ce),1),Ce.out&&(c.remove(Ce.g),R(Ce.g)))}if(vt){vt.k=Math.min(vt.k+se/.7,1);let Ce=vt.k*vt.k*(3-2*vt.k);h.position.lerpVectors(vt.p0,vt.p,Ce),u.target.lerpVectors(vt.t0,vt.t,Ce),h.fov=vt.f0+(vt.f-vt.f0)*Ce,h.updateProjectionMatrix(),h.lookAt(u.target),vt.k===1&&(vt=null,u.enabled=mt==="bench")}else if(mt==="bench")u.update();else if(mt==="title"&&!Ti){let[Ce]=vn.title;h.position.set(Ce[0]+Math.sin(U/9e3)*3.2,Ce[1]+Math.sin(U/13e3)*.5,Ce[2]),h.lookAt(u.target)}else if(mt==="room"&&(_e()&&Qe.clear(),Vt(se),h.position.copy(Rt()),u.target.copy(h.position).add(Kt().multiplyScalar(8)),h.lookAt(u.target),De-=se,De<=0)){De=.08;let Ce=[0,-.3,-.6,-.9].reduce((lt,fn)=>lt||b({x:0,y:fn}),null);Ce!==H&&(H=Ce,r(H))}te(U),f>0&&(l.shadowMap.needsUpdate=!0,f--);let Be=mt==="room"||mt==="bench";if(Be&&pe.update(se,{walking:mt==="room"?Lt:0,stride:tt,turning:!!C,low:mt==="bench"}),Se){re.enabled=Be,Ge.render();return}l.clear(),l.render(c,h),Be&&(l.clearDepth(),l.render(pe.scene,pe.camera))}),bn(),{setPc:G,setRoom:Re,setView:k,slide:Te,startHold:ae,stopHold:fe,use:oe,lock:xe,unlock:j,setClock(U,se){p.setClock(U,se),f=1},setLamps(U){p.setLamps(U)},setMouseSpeed(U){K=U},setQuality(U){Se=U,p.setOutside(U?.42:1),l.setPixelRatio(U?Math.min(devicePixelRatio,2):.8),p.setShadows(U?4096:1024),f=2,bn()},setTool:pe.setTool,setStick(U,se){At={x:U,y:se}},reach(U){pe.reach(ge(U.x,U.y),.22)},setHoldTime(U){we=U},cost:()=>({calls:l.info.render.calls,triangles:l.info.render.triangles}),where(U){let se=y.find(Ce=>F(Ce.userData.target,U));if(!se)return null;let Pe=se.getWorldPosition(new P).project(h),Be=n.getBoundingClientRect();return{x:Be.left+(Pe.x+1)/2*Be.width,y:Be.top+(1-Pe.y)/2*Be.height}}}}var ke=n=>document.getElementById(n),lh="pc-workshop",Om="pc-workshop-settings",It=n=>`${n<0?"\u2212":""}$${Math.abs(n).toLocaleString("en-US")}`,mo=n=>new Promise(e=>setTimeout(e,n)),jb=n=>"\u2605".repeat(n)+"\u2606".repeat(5-n),fr=(n,e)=>`${n} ${e}${n===1?"":"s"}`,Fm={remove:"Remove",install:"Install",cable:"Cables",clean:"Clean"},sd=matchMedia("(pointer: fine)").matches,km=n=>{try{return JSON.parse(localStorage.getItem(n))}catch{return null}},rd=(n,e)=>{try{return localStorage.setItem(n,typeof e=="string"?e:JSON.stringify(e)),!0}catch{return!1}},Vi={sound:!0,mouse:1,high:!0,...km(Om)},ch=km(lh),ne=null;try{ne=$d(ch)}catch{}var Bm=!1;try{let n=localStorage.getItem(lh);Bm=!!n&&!ne&&rd(`${lh}-damaged`,n)}catch{}var zm=()=>({view:"title",tab:"mail",mode:"remove",held:null,light:"",screen:"",busy:"",type:"gpu",fitsOnly:!0,basket:[],focus:null,warned:new Set,jobShut:innerWidth<900}),ie=zm(),Gm="This browser is not letting the game save. Your shop will be gone when you close it.",Lm=!1;function pr(){if(!ne)return!0;let n=rd(lh,ne);return!n&&!Lm&&(Lm=!0,Gn(Gm)),n}var gr=()=>["room","bench","computer"].includes(ie.view),Bt=()=>(ne&&ie.view!=="title"?ne.jobs.find(n=>n.id===ne.bench):null)||null,hh=()=>Bt()&&!ie.busy?Ud(Bt().pc,ie.mode,ie.held):[],Hm=Hn(Mo(1,Math.random,!1),{case:"gust",psu:"brick1000",board:"basaltpro",cpu:"volt7",cooler:"drift360",ram1:"flux32",ram2:"flux32",ssd:"dash4000",gpu:"tiger90",fan1:"aurora",fan2:"aurora",fan3:null,sleeves:"sleeveb",strip1:"silk",strip2:null,strip3:"silk"});Object.assign(Hm,{on:!0,tidy:!0,dust:[],panel:{on:!0,screws:[!0,!0]},glow:{color:"Cyan",effect:"breathing",fault:""}});var Na;function en(n,e,t="triangle",i=0,s=.06){if(Vi.sound)try{Na??=new AudioContext;let r=Na.createOscillator(),o=Na.createGain(),a=Na.currentTime+i;r.type=t,r.frequency.value=n,o.gain.setValueAtTime(s,a),o.gain.exponentialRampToValueAtTime(.001,a+e/1e3),r.connect(o).connect(Na.destination),r.start(a),r.stop(a+e/1e3)}catch{}}var tn={screw:()=>en(900,60,"square",0,.03),part:()=>en(240,120),slot:()=>{en(320,70),en(480,90,"triangle",.06)},cable:()=>en(620,70,"square",0,.03),dust:()=>en(1500,160,"sine",0,.03),tie:()=>{en(500,40,"square",0,.03),en(700,40,"square",.07,.03)},fill:()=>[0,.12,.22].forEach(n=>en(260+n*500,110,"sine",n)),drain:()=>[0,.14,.3].forEach(n=>en(360-n*500,140,"sine",n)),paste:()=>en(300,160,"sine"),page:()=>{en(700,50,"sine",0,.04),en(920,80,"sine",.05,.04)},bad:()=>en(140,350,"sawtooth",0,.04),good:()=>[523,659,784].forEach((n,e)=>en(n,220,"triangle",e*.09)),cash:()=>[784,988,1175,1568].forEach((n,e)=>en(n,260,"triangle",e*.08)),bell:()=>{en(1320,700,"sine",0,.05),en(1760,900,"sine",.18,.03)},click:()=>en(180,40,"square",0,.06)},st=Im(ke("view"),{onAct:Wm,onMiss(n){let e=Bt()&&Od(Bt().pc,ie.mode,n);e&&Gn(e)},onHover:od,onLook(n){ke("prompt").innerHTML=n&&ne?`<kbd>E</kbd> ${Qb(n)}`:"",ke("cross").classList.toggle("on",!!n)},onGo(n){let e=Vm(n);e==="far"?Gn("Too far away."):e==="computer"?mr("computer"):e==="door"?Km():e.startsWith("note:")?eM(e.slice(5)):e.startsWith("job:")?(dh(Number(e.slice(4))),tn.part(),Gn(`${uh(Bt())} is on the bench.`),Mt()):e==="bench"&&Bt()?mr("bench"):Gn("Nothing here yet.")},onPause:fh,onFrame:gM}),uh=n=>n.type==="flip"?`The ${n.subject}`:`${n.name}'s PC`;function Vm(n){let e=n==="shelf"&&ne.jobs.find(t=>t.id!==ne.bench);return e?`job:${e.id}`:n}function Qb(n){let e=Vm(n);if(e.startsWith("note:"))return"Read the note";if(e.startsWith("job:")){let t=ne.jobs.find(i=>i.id===Number(e.slice(4)));return t?`Put ${uh(t).replace("The ","the ")} on the bench`:""}return{computer:"Use the computer",door:"Close up and go home",shelf:"Empty shelf",bench:Bt()?`Work on ${uh(Bt()).replace("The ","the ")}`:"Workbench"}[e]}function Wm(n){let{pc:e}=Bt(),{held:t}=ie,i=st.where(n);i&&st.reach(i),n.kind==="part"&&st.slide(n.slot,!0);let s=Fd(ne,e,n,t);tn[n.kind](),ie.light="",ie.screen="",n.kind==="slot"&&(ie.held=null,t.id&&!le[t.id].rad&&(ie.held=ne.items.find(r=>r.id===t.id&&r.used===t.used&&Tn.some(o=>!ms(e,r.id,o)))||null)),(n.kind==="paste"||n.kind==="fill"&&!Ga(e))&&(ie.held=null),s&&id(`${le[s.id].name} is in your stock.`),Mt(),n.kind==="slot"&&st.slide(n.slot,!1),ie.focus=null}function Dm(n){if(n==="panel")return"Side panel";let e=Bt().pc.parts[n],t=ne.tools.includes("tester")&&n!=="case"?e.broken?". Tester: faulty":". Tester: works":"";return`${le[e.id].name}${n==="case"?"":`, ${yo(le[e.id])}`}${t}`}function od(n){let e=ke("tip");e.hidden=!n,n&&(ke("tiptext").textContent=n.target?.kind==="part"&&n.target.slot!=="panel"?`${n.target.label}. ${Dm(n.target.slot)}`:n.target?n.target.label:Dm(n.slot),ke("ring").style.setProperty("--k",n.progress??0),ke("ring").hidden=n.progress===void 0,e.style.left=`${Math.min(n.x+16,innerWidth-240)}px`,e.style.top=`${Math.min(n.y+16,innerHeight-90)}px`)}ke("view").addEventListener("keydown",n=>{if(ie.view!=="bench")return;let e=hh();if(["ArrowRight","ArrowDown","ArrowLeft","ArrowUp"].includes(n.key)){if(n.preventDefault(),!e.length)return id("Nothing to do in this mode.");let t=e.findIndex(i=>i.label===ie.focus?.label&&i.i===ie.focus?.i&&i.slot===ie.focus?.slot);ie.focus=e[(t+(n.key==="ArrowRight"||n.key==="ArrowDown"?1:-1)+e.length+(t<0&&n.key.match(/Left|Up/)?1:0))%e.length],Xm(),id(ie.focus.label)}else if((n.key==="Enter"||n.key===" ")&&!n.repeat&&ie.focus){n.preventDefault();let t=st.where(ie.focus);if(!t)return;["screw","fill"].includes(ie.focus.kind)?st.startHold(ie.focus,t.x,t.y):Wm(ie.focus)}});ke("view").addEventListener("keyup",n=>{(n.key==="Enter"||n.key===" ")&&st.stopHold()});function Xm(){if(ie.view==="title"||!ne){st.setPc(Hm,[],"ok"),st.setRoom({pcs:[],boxes:0});return}let n=Bt();n?.pc.on&&(n.pc.heat=ds(n.pc)),st.setPc(n?.pc,ie.view==="bench"?hh():[],ie.light,ie.focus),st.setHoldTime(ne.tools.includes("quick")?.2:.55),st.setRoom({pcs:ne.jobs.filter(t=>t!==n).map(t=>({id:t.id,box:t.pc.parts.case?.id})),boxes:ne.orders.length});let{held:e}=ie;ie.view!=="bench"?st.setTool("none"):e==="paste"?st.setTool("paste"):e?.coolant?st.setTool("bottle"):e?st.setTool("item",e.id||"panel"):st.setTool({cable:"plug",clean:"can"}[ie.mode]||"driver")}var Nm;function Gn(n){ke("toast").textContent=n,ke("toast").hidden=!1,clearTimeout(Nm),Nm=setTimeout(()=>{ke("toast").hidden=!0},4200)}var id=n=>{ke("live").textContent=n};function Wi(n,e=[["ok","OK"]],t=""){st.unlock();let i=ke("dialog");return i.open&&i.close(""),i.className=t,i.innerHTML=`${n}<form method="dialog">${e.map(([s,r],o)=>`<button value="${s}" class="${o?"":"main"}" ${o?"":"autofocus"}>${r}</button>`).join("")}</form>`,i.returnValue="",i.showModal(),new Promise(s=>{i.addEventListener("close",()=>{ie.view==="room"&&sd&&st.lock(),s(i.returnValue)},{once:!0})})}function eM(n){let e=!ne.notes.includes(n);e&&(ne.notes.push(n),pr()),tn.page(),Wi(`<p>${ks[n].text}</p>${e?`<small>Copied into your notebook. ${Object.keys(ks).filter(t=>ne.notes.includes(t)).length} of ${Object.keys(ks).length} found.</small>`:""}`,[["ok","Put it back"]],"sticky")}function ad(){let n=i=>`<article><h3>${i.title}</h3><p>${i.text}</p></article>`,e=Object.keys(ks).filter(i=>ne.notes.includes(i)).map(i=>n(ks[i])),t=Object.keys(mh).filter(i=>ne.notes.includes(`fault:${i}`)).map(i=>n(mh[i]));return tn.page(),Wi(`<h2>Notebook</h2>${t.length?`<h3 class="soft">Faults you have met</h3>${t.join("")}`:""}<h3 class="soft">The old owner's notes (${e.length} of ${Object.keys(ks).length})</h3>${e.join("")||"<p>Empty. He used to stick them everywhere.</p>"}`,[["ok","Close"]],"book")}function tM(){if(ke("top").hidden=!gr(),ke("away").hidden=!["bench","computer"].includes(ie.view),ke("walk").hidden=ie.view!=="room",ke("top").hidden)return;let n=ci(ne),e=Xd(ne),t=ne.ratings.length?(ne.ratings.reduce((i,s)=>i+s,0)/ne.ratings.length).toFixed(1):"\u2013";ke("top").innerHTML=`<span id="time"></span><span>Day <b>${ne.day}</b></span><span class="${ne.cash<0?"low":""}">Cash <b>${It(ne.cash)}</b></span>
    <span>Level <b>${n}</b> ${e?`<progress max="${e}" value="${ne.xp}" aria-label="${ne.xp} of ${e} experience"></progress>`:""}</span><span>Rating <b>${t}${t==="\u2013"?"":" \u2605"}</b></span>
    <span class="end">Email <b>${ne.inbox.length}</b></span><button data-act="book" data-key="book">Notebook (N)</button><button data-act="pause" data-key="pause">Menu</button>`,$m()}function $m(){let n=!ne.relaxed&&ne.time>=Xs-60;ke("time")&&(ke("time").innerHTML=ne.relaxed?"Relaxed":`<b class="${n?"late":""}">${$s(ne.time)}</b>`)}function qm(n){if(n.type==="flip")return"No deadline.";if(n.rush)return Sr(ne,n)?`Rush missed (${$s(n.rush.by)}).`:`Rush: today by ${$s(n.rush.by)}, for ${It(n.rush.extra)} extra.`;let e=So(ne,n);return e>1?`Due in ${e} days.`:e===1?"Due tomorrow.":e===0?"Due today.":`${fr(-e,"day")} late.`}var Ym=n=>n.type==="flip"?`You paid ${It(n.paid)}. Working, it would sell for ${It(wo(n.pc))}.`:n.vague?`Pays ${It(n.pay)} plus the cost of any faulty part.`:`Pays ${It(n.pay)}${n.deposit?`, ${It(n.deposit)} of it up front for parts`:""}.`;function nM(){let n=Bt();if(ke("job").hidden=ie.view!=="bench"||!n,ke("job").hidden)return;let e=wh(n),t=n.type==="flip";ke("job").innerHTML=`${ne.jobs.length>1?`<div class="chips">${ne.jobs.map(i=>`<button data-act="bench" data-id="${i.id}" data-key="bench-${i.id}" aria-pressed="${i===n}">${i.name}</button>`).join("")}</div>`:""}
    <details ${ie.jobShut?"":"open"}><summary>${n.subject}</summary>
    <p class="soft">${t?"":`From ${n.name}. `}<span class="${!t&&So(ne,n)<0||Sr(ne,n)?"bad":""}">${qm(n)}</span> ${Ym(n)}</p><p>${n.text}</p>
    ${n.goals.style?iM(n):""}<ul class="check">${e.map(i=>`<li class="${i.ok?"ok":""}">${i.ok?"\u2713":"\u25CB"} ${i.text}<span class="sr">${i.ok?" (done)":" (not done)"}</span></li>`).join("")}</ul>
    <div class="row"><button class="main" data-act="finish" data-key="finish" ${e.some(i=>i.must&&!i.ok)?"disabled":""}>${t?"Sell it":"Send it back"}</button><button data-act="giveup" data-key="giveup">${t?"Break for parts":"Give up"}</button></div></details>`}function iM(n){let e=br(n.pc,n.goals.style),t=gi[n.goals.style.theme],i=(s,r,o)=>`<div><span>${s}</span><meter min="0" max="${o}" value="${r}">${r} of ${o}</meter><b>${r}</b></div>`;return`<div class="style"><b>${t.name}: ${e.total} of 100</b>${i("Colours",e.colours,40)}${i("Lights",e.lights,25)}${i("Tidiness",e.tidy,20)}${i("Finish",e.finish,15)}</div>`}var Zm=n=>n.used?ne.tools.includes("tester")?n.broken?"Used, faulty":"Used, works":"Used, untested":"New";function sM(n){if(n.panel.on)return'<p class="soft">The side panel is on.</p>';let e=(r,o,a,l,c)=>`<button class="item" data-act="hold" data-id="${r}" data-key="hold-${r}" aria-pressed="${l}" ${c?'aria-disabled="true"':""}><b>${o}</b><small>${c||a}</small></button>`,t="";if(n.parts.case&&(t+=e("panel","Side panel","Leaning on the bench",ie.held==="panel","")),n.parts.cpu&&!n.parts.cooler&&!n.paste&&(t+=e("paste","Grey tube","Thermal paste",ie.held==="paste","")),Ga(n))for(let[r,o]of Object.entries(Ed))t+=e(`coolant-${r}`,`${o} coolant`,`Squeeze ${n.coolant.level} of ${ps}`,ie.held?.coolant===r,"");let i=r=>Tn.filter(o=>Jt[o].type===le[r.id].type).map(o=>ms(n,r.id,o)),s=ne.items.map((r,o)=>({i:r,n:o,why:i(r).every(Boolean)?i(r).at(-1):""})).sort((r,o)=>!!r.why-!!o.why);return t+=s.map(({i:r,n:o,why:a})=>e(o,le[r.id].name,`${Zm(r)}. ${yo(le[r.id])}`,ie.held===r,a)).join(""),t+(ne.items.length?"":'<p class="soft">No parts in stock.</p>')}function rM(){let n=Bt();if(ke("panel").hidden=ie.view!=="bench"||!n,ke("panel").hidden)return;let{pc:e}=n,t=hh().length,i=e.panel.on&&ie.mode!=="remove"?"The side panel is on.":{remove:t?"Hold to turn a screw. Click to lift a part.":"Nothing will come off.",cable:t?hh()[0].kind==="tie"?"All plugged in, and all over the place.":"Something is unplugged.":"Every cable is plugged in and tied back.",clean:t?"Click the dust.":"No dust left. Lovely."}[ie.mode];ke("panel").innerHTML=`<div class="modes" role="group" aria-label="What to do with the PC">${Object.entries(Fm).map(([s,r],o)=>`<button data-act="mode" data-id="${s}" data-key="mode-${s}" aria-pressed="${ie.mode===s}">${r} <kbd>${o+1}</kbd></button>`).join("")}</div>
    <div class="tray">${ie.mode==="install"?sM(e):`<p class="soft">${i}</p>`}</div>
    <div class="test"><div class="screen ${e.on?"lit":""}" role="status">${aM(e)}</div>
    <div class="row"><button class="power" data-act="power" data-key="power" ${ie.busy||!e.parts.board?"disabled":""}>${e.on?"Turn off":"Power"}</button>
    ${e.on?`<button data-act="scan" data-key="scan" ${ie.busy?"disabled":""}>Virus scan</button><button data-act="mark" data-key="mark" ${ie.busy?"disabled":""}>FrameMark</button>`:""}</div>${e.on?oM(e):""}</div>`}function oM(n){let e=Ai(n);if(!e.lit.length&&!Bs(n).length)return"";let{color:t,effect:i,fault:s}=n.glow;return`<fieldset class="lights"><legend>Lights</legend><div class="swatches">${Object.entries(hs).map(([r,o])=>`<button data-act="colour" data-id="${r}" data-key="colour-${r}" aria-pressed="${t===r}" title="${r}" aria-label="${r}" style="--c:${o}">${r==="Off"?"\u2715":""}</button>`).join("")}</div>
    <p>${t}</p><label>Effect <select data-act="effect" data-key="effect">${Object.entries(xd).map(([r,o])=>`<option value="${r}" ${i===r?"selected":""}>${o}</option>`).join("")}</select></label>
    <small>${e.leds} of ${e.budget} lights on the 5 V plugs${e.over?". That is too many: the last one flickers":""}${e.dark?`. ${fr(e.dark,"light")} not plugged in`:""}</small>
    <div class="row"><button data-act="sync" data-key="sync">Sync all</button><button data-act="count" data-key="count">Count lights</button></div></fieldset>`}function aM(n){return ie.busy==="boot"?"<p>\u2026</p>":ie.busy?`<p>${ie.busy==="scan"?"Scanning files\u2026":"Running FrameMark\u2026"}</p><div class="load"></div>`:ie.screen?`<p>${ie.screen}</p>`:n.on?`<p>${Vs(n)} GB memory, ${le[n.parts.ssd.id].name.replace("Dash ","")} of storage.<br>Under load: ${ds(n)} \xB0C, ${yr(n)} dB.</p>`:'<p class="off">Test screen</p>'}function lM(){let n=ne.jobs.length>=Mr(ne);return`<h2>Email</h2><p class="soft">${ne.jobs.length} of ${Mr(ne)} places in the shop are taken.</p>${ne.inbox.map(e=>`<article><h3>${e.subject}${e.rush?' <span class="tag">Rush</span>':""}</h3><p class="soft">From ${e.name}</p><p>${e.text}</p>
    <p><b>${Ym(e)}</b> ${e.rush?`${It(e.rush.extra)} more if it is ready by ${$s(e.rush.by)} today.`:`You would have ${fr(e.days,"day")}.`}</p><button class="main" data-act="accept" data-id="${e.id}" data-key="accept-${e.id}" ${n?"disabled":""}>Take the job</button></article>`).join("")||"<p>No new email today.</p>"}`}function cM(){let n=ne.jobs.length>=Mr(ne);return ci(ne)<2?"<h2>Used PCs</h2><p>Sellers want to see a shop with some reputation first. Come back at level 2.</p>":`<h2>Used PCs</h2><p class="soft">No returns, no promises. Whatever you buy takes a place in the shop.</p>${ne.market.map(e=>`<article><h3>${[e.pc.parts.cpu,e.pc.parts.gpu].map(t=>le[t.id].name).join(" and ")}, ${Vs(e.pc)} GB</h3><p class="soft">Sold by ${e.seller}</p><p>\u201C${e.note}\u201D</p>
    <p>If it worked, it would sell for about <b>${It(wo(e.pc))}</b>.</p><button class="main" data-act="used" data-id="${e.id}" data-key="used-${e.id}" ${n||ne.cash<e.price?"disabled":""}>Buy for ${It(e.price)}</button></article>`).join("")||"<p>Nothing for sale today.</p>"}`}function hM(){let n=ci(ne),e=Bt()?.pc,t=ie.fitsOnly&&e,i=Object.entries(le).filter(([r,o])=>o.type===ie.type&&(!t||Id(e,r))).sort((r,o)=>r[1].price-o[1].price),s=ie.basket.reduce((r,o)=>r+le[o].price,0);return`<h2>Parts shop</h2><div class="chips">${Object.entries(dd).map(([r,o])=>`<button data-act="type" data-id="${r}" data-key="type-${r}" aria-pressed="${ie.type===r}">${o}</button>`).join("")}</div>
    ${e?`<label class="tick"><input type="checkbox" data-act="fits" data-key="fits" ${ie.fitsOnly?"checked":""}> Only show what fits the PC on the bench</label>`:""}
    <div class="cols"><div>${i.map(([r,o])=>`<div class="line"><div><b>${o.name}</b><small>${yo(o)}</small></div>
      ${o.level>n?`<span class="soft">Level ${o.level}</span>`:`<button data-act="add" data-id="${r}" data-key="add-${r}" aria-label="Add ${o.name} to basket, ${It(o.price)}">${It(o.price)}</button>`}</div>`).join("")||`<p>Nothing in this group fits that PC.${ie.type==="strip"?" There is nowhere on the board to plug a light in.":""}</p>`}</div>
    <aside><h3>Basket</h3>${ie.basket.map((r,o)=>`<div class="line"><span>${le[r].name}</span><button data-act="drop" data-id="${o}" data-key="drop-${o}" aria-label="Remove ${le[r].name} from basket">${It(le[r].price)} \u2715</button></div>`).join("")||'<p class="soft">Empty. Each order has one delivery fee.</p>'}
      ${Object.entries(_h).map(([r,o])=>`<button class="${r==="slow"?"main":""} wide" data-act="buy" data-id="${r}" data-key="buy-${r}" ${ie.basket.length?"":"disabled"}>${o.name}: ${It(ie.basket.length?s+o.price:o.price)}</button>`).join("")}
      ${ne.orders.length?`<p class="soft">Arriving tomorrow: ${ne.orders.map(r=>le[r].name).join(", ")}</p>`:""}</aside></div>`}var uM=()=>`<h2>Stock</h2>${ne.items.map((n,e)=>`<div class="line"><div><b>${le[n.id].name}</b><small>${Zm(n)}. ${yo(le[n.id])}</small></div><button data-act="sell" data-id="${e}" data-key="sell-${e}">Sell for ${It(Th(n))}</button></div>`).join("")||"<p>Nothing in stock.</p>"}`,dM=()=>`<h2>Tools</h2>${Object.entries(xr).map(([n,e])=>`<div class="line"><div><b>${e.name}</b><small>${e.text}</small></div>${ne.tools.includes(n)?'<span class="good">Owned</span>':e.level>ci(ne)?`<span class="soft">Level ${e.level}</span>`:`<button data-act="tool" data-id="${n}" data-key="tool-${n}" ${ne.cash<e.price?"disabled":""}>${It(e.price)}</button>`}</div>`).join("")}`;function fM(){if(ke("computer").hidden=ie.view!=="computer",ke("computer").hidden)return;let n={mail:`Email (${ne.inbox.length})`,shop:"Parts shop",used:"Used PCs",stock:"Stock",tools:"Tools"},e=ke("page")?.scrollTop||0,t=ke("page")?.dataset.tab;ke("computer").innerHTML=`<nav aria-label="Computer">${Object.entries(n).map(([i,s])=>`<button data-act="tab" data-id="${i}" data-key="tab-${i}" aria-pressed="${ie.tab===i}">${s}</button>`).join("")}</nav>
    <div id="page" data-tab="${ie.tab}">${{mail:lM,shop:hM,used:cM,stock:uM,tools:dM}[ie.tab]()}</div>`,t===ie.tab&&(ke("page").scrollTop=e)}function pM(){ke("title").hidden=ie.view!=="title",ke("go-on").hidden=!ne,ne&&(ke("go-on").textContent=`Continue: day ${ne.day}, ${It(ne.cash)}`)}function Mt(){let n=document.activeElement?.dataset?.key;pM(),tM(),nM(),rM(),fM(),n&&document.querySelector(`[data-key="${n}"]`)?.focus({preventScroll:!0}),Xm(),gr()&&pr()}var nd=0,Ua=-1,mM=()=>gr()&&!ne.relaxed&&!ke("dialog").open&&!document.hidden;function gM(n){if(!ne||!gr())return;if(ne.relaxed){let i=new Date,s=i.getHours()*60+i.getMinutes();s!==Ua&&(Ua=s,st.setClock(11.5,s/60));return}if(!mM())return;ne.time+=n*Cd,nd+=n,nd>5&&(nd=0,pr());let e=Math.floor(ne.time);if(e===Ua)return;Ua=e,st.setClock(ne.time/60),$m();let t=(i,s)=>{ie.warned.has(i)||(ie.warned.add(i),tn.bell(),Gn(s))};ne.time>=Xs-60&&t("hour","One hour until closing."),ne.time>=Xs-15&&t("soon","Fifteen minutes until closing.");for(let i of ne.jobs)i.rush&&!Sr(ne,i)&&i.rush.by-ne.time<=30&&t(`rush${i.id}`,`${i.name} needs that PC by ${$s(i.rush.by)}.`);ne.time>=Xs&&!ie.busy&&Km()}var ld=!1,Jm=n=>{ie.view==="night"&&(n.preventDefault(),ld=!0)};addEventListener("keydown",Jm);addEventListener("pointerdown",Jm);async function oh(n,e=()=>{}){let t=performance.now();for(let i=0;i<1;)i=ld?1:Math.min((performance.now()-t)/1e3/n,1),e(i),i<1&&await mo(16)}async function Km(){let n=ne.relaxed?16.5:ne.time/60,e=ne.day,t=!ne.relaxed&&ne.time>=Xs,i=nf(ne);pr(),ld=!1,Object.assign(ie,{view:"night",held:null,light:"",screen:"",basket:[],warned:new Set}),st.unlock(),od(null),ke("toast").hidden=!0,st.setView("door"),Mt(),await oh(1.1),tn.click(),st.setLamps(0),await oh(.5),await oh(3,r=>st.setClock(n+(21.5-n)*r)),await oh(.6);let s=ne.jobs.filter(r=>r.type!=="flip"&&So(ne,r)<=0);ke("night").innerHTML=`<div><p class="soft">${t?"Closing time":"You lock up"}</p><h2>Day ${e}</h2><p class="big ${i.earned<0?"low":""}">${i.earned<0?"":"+"}${It(i.earned)} <small>in the till</small></p>
    <ul><li>${fr(i.done,"PC")} finished</li>${i.puddles?'<li class="low">There is a puddle on the shelf. A loop has run dry.</li>':""}${i.bill?`<li>Rent and power: ${It(-i.bill)}</li>`:""}<li>${fr(i.mail,"new email")} for the morning</li>${i.delivered?`<li>${fr(i.delivered,"part")} on the doorstep</li>`:""}${s.map(r=>`<li class="low">${uh(r)}: ${qm(r).toLowerCase()}</li>`).join("")}</ul>
    <button class="main" id="morning">Open up on day ${ne.day}</button></div>`,ke("night").classList.add("on"),ke("morning").focus({preventScroll:!0}),ke("morning").onclick=async()=>{ke("morning").onclick=null,ke("fade").classList.add("on"),await mo(450),ke("night").classList.remove("on"),cd(),await mo(80),ke("fade").classList.remove("on"),tn.bell()}}function cd(){Ua=-1,st.setLamps(1),st.setClock(ne.relaxed?11.5:ne.time/60),ie.view="room",st.setView("room",!0),Mt(),sd&&st.lock()}function jm(){ie=zm(),st.unlock(),st.setLamps(.1),st.setClock(20.2),st.setView("title",!0),Mt()}async function xM(){let n=await Wi(`<h2>New shop</h2>${ne?`<p class="bad">This replaces your shop on day ${ne.day}.</p>`:""}<p><b>Normal:</b> the shop is open from 9:00 to 18:00, about eight minutes. Rush jobs pay extra.</p><p><b>Relaxed:</b> no clock. You go home when you feel like it.</p>`,[["normal","Normal"],["relaxed","Relaxed"],["","Back"]]);n&&(ne=Eh(Math.random,n==="relaxed"),ch=ne,st.setView("door",!0),cd(),Wi(`<p>The shop is yours now. The kettle works. The rest you will have to find out.</p><p>I left notes. I never was much good at explaining.</p><p class="sign">R.</p>
    <table class="controls"><tr><td><kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd></td><td>Walk</td></tr><tr><td>Mouse</td><td>Look</td></tr><tr><td><kbd>E</kbd> or click</td><td>Use, and step away again</td></tr><tr><td><kbd>N</kbd></td><td>Notebook</td></tr><tr><td><kbd>Esc</kbd></td><td>Pause</td></tr></table>`,[["ok","Go in"]],"letter"))}function _M(){let n=ch?.v===1;ch=ne,st.setView("door",!0),cd(),n&&Wi("<h2>The shop has been refitted</h2><p>Your cash, level, tools and stock came with you. The PCs you were working on went back to their owners.</p>")}function Qm(){return Wi(`<h2>Settings</h2><label class="tick"><input type="checkbox" data-act="sound" ${Vi.sound?"checked":""}> Sound</label>
    <label class="tick"><input type="checkbox" data-act="high" ${Vi.high?"checked":""}> High quality graphics</label>
    <label class="tick"><input type="checkbox" data-act="full" ${document.fullscreenElement?"checked":""}> Full screen</label>
    <label class="tick">Mouse speed <input type="range" data-act="mouse" min="0.3" max="2.5" step="0.1" value="${Vi.mouse}"></label>`,[["ok","Done"]])}async function fh(){if(!gr()||ke("dialog").open)return;let n=await Wi(`<h2>Paused</h2><p class="soft">${ne.relaxed?"":"The clock has stopped. "}${pr()?"Your shop is saved.</p>":`</p><p class="bad">${Gm}</p>`}`,[["","Carry on"],["book","Notebook"],["set","Settings"],["quit","Quit to title"]],"stack");n==="book"&&await ad(),n==="set"&&await Qm(),n==="quit"?(pr(),jm()):n&&fh()}function ah(){st.setQuality(Vi.high),st.setMouseSpeed(Vi.mouse),rd(Om,Vi)}function mr(n){ie.view=n,st.setView(n==="computer"?"desk":n),n!=="room"?st.unlock():sd&&st.lock(),od(null),Mt()}function dh(n){ne.bench=n,Object.assign(ie,{mode:"remove",held:null,light:"",screen:"",focus:null})}async function yM(){let{pc:n}=Bt();if(n.on){n.on=!1,ie.light="",ie.screen="",Mt();return}let e=Ws(n);if(Object.assign(ie,{busy:"boot",screen:"",held:null}),en(90,180,"square",0,.04),e.light!=="none"){let t=["cpu","dram","vga","boot"];for(let i of t){if(ie.light=i,Mt(),await mo(330),e.light===i||e.light==="all")break;en(500+90*t.indexOf(i),60)}}else Mt(),await mo(700);kd(n),Object.assign(ie,{busy:"",light:e.light,screen:e.text}),tn[e.ok?"good":"bad"](),!e.ok&&!ne.notes.includes(`fault:${e.light}`)&&(ne.notes.push(`fault:${e.light}`),Gn("A new page in your notebook.")),Mt()}async function Um(n){let{pc:e}=Bt();ie.busy=n,Mt(),await mo(2e3),ie.busy="",n==="scan"?(ie.screen=e.virus?"Found and removed 14 nasty files.":"No viruses found.",e.virus=!1):(e.score=us(e),ie.screen=`FrameMark score: <b>${e.score.toLocaleString("en-US")}</b>`),tn.good(),Mt()}function vM(){let n=ef(ne,Bt());if(!n)return;tn.cash();let e=n.level?[...Object.values(le),...Object.values(xr)].filter(i=>i.level===n.level).map(i=>i.name):[];dh(ne.bench),ne.jobs.length?Mt():mr("room");let t=[`Paid ${It(n.pay)}`,n.refund&&`${It(n.refund)} for the faulty parts`,n.extra&&`${It(n.extra)} for the rush`,n.praise&&`${It(n.praise)} because it looks ${n.style>=90?"incredible":"great"}`,n.tip&&`a ${It(n.tip)} tip`].filter(Boolean).join(", plus ");Wi(`${n.type==="flip"?`<h2>Sold for ${It(n.pay)}</h2><p>That is ${n.profit<0?`${It(-n.profit)} less`:`${It(n.profit)} more`} than you paid, before parts.</p>`:`<h2>${n.stars===5?`${n.name} is delighted`:n.stars===4?`${n.name} says thanks`:`${n.name} is not impressed`}</h2><p class="stars" aria-label="${n.stars} out of 5 stars">${jb(n.stars)}</p><p>${t}.${n.missed?" The rush was missed.":""}${n.late?` It was ${fr(n.late,"day")} late.`:""}</p>`}
    <p>You earned ${n.xp} experience.</p>${n.level?`<h3>Level ${n.level}</h3><p>${e.length?`Now available: ${e.join(", ")}.`:"Harder jobs are on their way."}</p>`:""}`,[["ok","Next"]])}var e0={book:ad,pause:fh,away:()=>mr("room"),"go-on":_M,"new-shop":xM,settings:Qm,tab:n=>{ie.tab=n,Mt(),ke("page").scrollTop=0},mode(n){ie.mode=n,ie.held=null,ie.focus=null,Bt().pc.on&&(Bt().pc.on=!1,ie.screen="",ie.light=""),Mt()},hold(n){if(n.startsWith("coolant-")){let i=n.slice(8);return ie.held=ie.held?.coolant===i?null:{coolant:i},ie.focus=null,Mt()}let e=n==="panel"||n==="paste"?n:ne.items[n],{pc:t}=Bt();if(e.id){let i=Tn.filter(s=>Jt[s].type===le[e.id].type).map(s=>ms(t,e.id,s));if(i.every(Boolean))return Gn(i.at(-1))}ie.held=ie.held===e?null:e,ie.focus=null,Mt()},bench:n=>{dh(Number(n)),Mt()},colour(n){Bt().pc.glow.color=n,tn.cable(),Mt()},sync(){let{glow:n}=Bt().pc;n.fault==="odd"?(n.fault="",tn.good()):tn.cable(),Mt()},count(){let{glow:n}=Bt().pc;n.fault==="half"?(n.fault="",tn.good()):tn.cable(),Mt()},power:yM,scan:()=>Um("scan"),mark:()=>Um("mark"),finish:vM,async giveup(){let n=Bt(),e=n.type==="flip",t=Ah(n);await Wi(e?"<h2>Break it for parts?</h2><p>Every part goes into your stock, working or not.</p>":`<h2>Send it back unfinished?</h2><p>${n.name} gives you one star${n.deposit?` and gets the ${It(n.deposit)} deposit back`:""}.</p>${t?`<p class="bad">Parts are missing from the PC. You will be charged ${It(t)} for them.</p>`:""}`,[["yes",e?"Break it up":"Give up"],["","Keep working"]])&&(tf(ne,n),dh(ne.bench),ne.jobs.length?Mt():mr("room"))},accept(n){let e=qd(ne,Number(n));if(e)return Gn(e);tn.slot(),Gn("Someone knocks, and leaves a PC."),Mt()},used(n){let e=Kd(ne,Number(n));if(e)return Gn(e);tn.slot(),Gn("It is yours now. For better or worse."),Mt()},type:n=>{ie.type=n,Mt()},add:n=>{ie.basket.push(n),tn.cable(),Mt()},drop:n=>{ie.basket.splice(n,1),Mt()},buy(n){let e=Yd(ne,ie.basket,n);if(e)return Gn(e);ie.basket=[],tn.part(),Gn(n==="fast"?"A courier drops the parts in your stock.":"Ordered for tomorrow."),Mt()},sell(n){let e=ne.items[n];ie.held===e&&(ie.held=null),Zd(ne,e),tn.cable(),Mt()},tool(n){let e=Jd(ne,n);if(e)return Gn(e);tn.good(),Mt()}};document.addEventListener("click",n=>{let e=n.target.closest("button[data-act]");e&&!(ie.busy&&e.dataset.act!=="tab")&&e0[e.dataset.act](e.dataset.id)});var hd=!1;addEventListener("pointerdown",()=>{hd=!0},!0);addEventListener("keydown",()=>{hd=!1},!0);document.addEventListener("input",n=>{let{act:e}=n.target.dataset,t=n.target.checked;e==="effect"&&(Bt().pc.glow.effect=n.target.value,hd&&n.target.blur(),Mt()),e==="fits"&&(ie.fitsOnly=t,Mt()),e==="sound"&&(Vi.sound=t,ah()),e==="high"&&(Vi.high=t,ah()),e==="mouse"&&(Vi.mouse=Number(n.target.value),ah()),e==="full"&&(t?document.documentElement.requestFullscreen():document.exitFullscreen()).catch(()=>{n.target.checked=!t})});addEventListener("keydown",n=>{n.repeat||ie.busy||!gr()||ke("dialog").open||n.ctrlKey||n.metaKey||n.altKey||n.target.closest?.("select")||(n.code==="KeyE"&&(ie.view==="room"?st.use():mr("room")),n.code==="KeyN"&&ad(),n.key==="Escape"&&(ie.view==="room"?fh():mr("room")),ie.view==="bench"&&/^Digit[1-4]$/.test(n.code)&&Bt()&&e0.mode(Object.keys(Fm)[n.code.at(-1)-1]))});function t0(n){let e=ke("stick").getBoundingClientRect(),t=(n.clientX-e.left)/e.width*2-1,i=(n.clientY-e.top)/e.height*2-1,s=Math.max(1,Math.hypot(t,i));t/=s,i/=s,ke("stick").style.setProperty("--x",t),ke("stick").style.setProperty("--y",i),st.setStick(t,i)}function bM(){ke("stick").style.setProperty("--x",0),ke("stick").style.setProperty("--y",0),st.setStick(0,0)}ke("stick").addEventListener("pointerdown",n=>{ke("stick").setPointerCapture(n.pointerId),t0(n)});ke("stick").addEventListener("pointermove",n=>{n.buttons&&t0(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])ke("stick").addEventListener(n,bM);ke("job").addEventListener("toggle",n=>{ie.jobShut=!n.target.open},!0);addEventListener("pagehide",()=>{gr()&&pr()});ah();jm();Bm&&Wi("<h2>Your shop could not be opened</h2><p>The save is damaged. A copy has been kept in this browser, and you can start a new shop.</p>");})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
