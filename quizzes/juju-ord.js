// ============================================================================
//  JUJU – ORDLISTAN  (här lägger du till nya ord – se docs/JUJU.md)
// ============================================================================
//  En rad per ord:   en/ett ord, bestämd form, plural, bestämd plural = engelska
//      en cykel, cykeln, cyklar, cyklarna = bicycle/bike
//  • Börja alltid med "en" eller "ett".
//  • Alla fyra formerna måste finnas. Flera rätta svar skiljs med snedstreck: radior/radioapparater
//  • Ny grupp: en rad som börjar med #   →   # Svenskt namn | English name | emoji
//  • Fraser och andra ord utan böjning: lägg till "| fras" sist på grupp-raden.
//    Då skrivs varje rad bara   svenska = engelska   (komma är tillåtet här):
//      Jag mår bra, tack. = I'm fine, thanks./I am fine, thank you.
//  • Rader som börjar med // och tomma rader hoppas över.
//  Orden hamnar automatiskt i: det hemliga ämnet Juju (#/juju), Grammatik (en/ett + plural)
//  och Språk (svenska ↔ engelska).
// ============================================================================
window.JUJU_ORD = `
# Blandade ord | Mixed words | 🧩
en cykel, cykeln, cyklar, cyklarna = bicycle/bike
en syster, systern, systrar, systrarna = sister
en broder/en bror, brodern/brorn, bröder, bröderna = brother
en doktor, doktorn, doktorer, doktorerna = doctor
ett exempel, exemplet, exempel, exemplen = example
ett vatten, vattnet, vatten, vattnen = water
ett fönster, fönstret, fönster, fönstren = window
ett nummer, numret, nummer, numren = number
ett rum, rummet, rum, rummen = room
en kam, kammen, kammar, kammarna = comb
en stam, stammen, stammar, stammarna = trunk/stem/tribe
ett program, programmet, program, programmen = programme/program
en man, mannen, män, männen = man
en mun, munnen, munnar, munnarna = mouth
en vän, vännen, vänner, vännerna = friend

# Personer och släkt | People and relatives | 👪
en pojke, pojken, pojkar, pojkarna = boy
en kille, killen, killar, killarna = guy/boy
en make, maken, makar, makarna = husband
en kvinna, kvinnan, kvinnor, kvinnorna = woman
en flicka, flickan, flickor, flickorna = girl
en tjej, tjejen, tjejer, tjejerna = girl (informal)/girl/gal
en maka, makan, makor, makorna = wife (formal)/wife/spouse
en fru, frun, fruar, fruarna = wife/Mrs
en hustru, hustrun, hustrur, hustrurna = wife (old-fashioned)/wife
en pappa, pappan, pappor, papporna = dad/father
en son, sonen, söner, sönerna = son
en morbror, morbrodern/morbrorn, morbröder, morbröderna = uncle (mother's brother)/uncle
en farbror, farbrodern/farbrorn, farbröder, farbröderna = uncle (father's brother)/uncle
en mamma, mamman, mammor, mammorna = mum/mom/mother
en dotter, dottern, döttrar, döttrarna = daughter
en moster, mostern, mostrar, mostrarna = aunt (mother's sister)/aunt
en faster, fastern, fastrar, fastrarna = aunt (father's sister)/aunt
ett syskon, syskonet, syskon, syskonen = sibling
en släkting, släktingen, släktingar, släktingarna = relative
en person, personen, personer, personerna = person
en kamrat, kamraten, kamrater, kamraterna = companion/friend/mate/classmate
ett barn, barnet, barn, barnen = child/kid
en kusin, kusinen, kusiner, kusinerna = cousin
en människa, människan, människor, människorna = human/person/human being
en kompis, kompisen, kompisar, kompisarna = buddy/mate/friend/pal

# Huset och rummen | The house and the rooms | 🏠
en villa, villan, villor, villorna = detached house/villa/house
en källare, källaren, källare, källarna = basement/cellar
en tvättstuga, tvättstugan, tvättstugor, tvättstugorna = laundry room
ett kök, köket, kök, köken = kitchen
ett vardagsrum, vardagsrummet, vardagsrum, vardagsrummen = living room
ett badrum, badrummet, badrum, badrummen = bathroom
ett tak, taket, tak, taken = roof/ceiling
en vägg, väggen, väggar, väggarna = wall
en dörr, dörren, dörrar, dörrarna = door
en våning, våningen, våningar, våningarna = storey/story/floor
en trappa, trappan, trappor, trapporna = stairs/staircase
en hall, hallen, hallar, hallarna = hall/hallway
en toalett, toaletten, toaletter, toaletterna = toilet
ett sovrum, sovrummet, sovrum, sovrummen = bedroom
en balkong, balkongen, balkonger, balkongerna = balcony
ett golv, golvet, golv, golven = floor
ett flerfamiljshus, flerfamiljshuset, flerfamiljshus, flerfamiljshusen = block of flats/apartment building
en lägenhet, lägenheten, lägenheter, lägenheterna = flat/apartment

# Saker i hemmet | Things at home | 🔑
en nyckel, nyckeln, nycklar, nycklarna = key
en tvättmaskin, tvättmaskinen, tvättmaskiner, tvättmaskinerna = washing machine
en torktumlare, torktumlaren, torktumlare, torktumlarna = tumble dryer/dryer
ett strykbräde, strykbrädet, strykbräden, strykbrädena = ironing board
en radio, radion, radioapparater/radior, radioapparaterna/radiorna = radio
en fjärrkontroll, fjärrkontrollen, fjärrkontroller, fjärrkontrollerna = remote control/remote
en video, videon, videor, videorna = video
en telefon, telefonen, telefoner, telefonerna = telephone/phone
en telefonsvarare, telefonsvararen, telefonsvarare, telefonsvararna = answering machine
en klädhängare, klädhängaren, klädhängare, klädhängarna = hanger/clothes hanger/coat hanger
ett element, elementet, element, elementen = radiator
ett torkskåp, torkskåpet, torkskåp, torkskåpen = drying cabinet
en mangel, mangeln, manglar, manglarna = mangle
ett strykjärn, strykjärnet, strykjärn, strykjärnen = iron
en teve/en tv, teven/tv:n, tevear/tv-apparater, tevearna/tv-apparaterna = TV/television
en stereo, stereon, stereor, stereorna = stereo
en bandspelare, bandspelaren, bandspelare, bandspelarna = tape recorder
en fax, faxen, faxar, faxarna = fax
en dator, datorn, datorer, datorerna = computer
en gardin, gardinen, gardiner, gardinerna = curtain

# Badrummet | The bathroom | 🛁
en dusch, duschen, duschar, duscharna = shower
ett tvättfat, tvättfatet, tvättfat, tvättfaten = washbasin/sink/basin
en toalettstol, toalettstolen, toalettstolar, toalettstolarna = toilet seat/toilet bowl/toilet
en tvål, tvålen, tvålar, tvålarna = soap
en tandborste, tandborsten, tandborstar, tandborstarna = toothbrush
ett skåp, skåpet, skåp, skåpen = cupboard/cabinet
en handduk, handduken, handdukar, handdukarna = towel
ett badkar, badkaret, badkar, badkaren = bathtub/bath/tub
en kran, kranen, kranar, kranarna = tap/faucet
ett toalettpapper, toalettpappret, toalettpapper, toalettpappren = toilet paper/toilet roll
ett schampo, schampot, schampon, schampona = shampoo
en tandkräm, tandkrämen, tandkrämer, tandkrämerna = toothpaste
en spegel, spegeln, speglar, speglarna = mirror

# Köket | The kitchen | 🍳
en kökspis/en spis, kökspisen/spisen, kökspisar/spisar, kökspisarna/spisarna = stove/cooker
en kyl, kylen, kylar, kylarna = fridge/refrigerator
en diskbänk, diskbänken, diskbänkar, diskbänkarna = kitchen sink/sink
en fläkt, fläkten, fläktar, fläktarna = fan/extractor fan/cooker hood
en frys, frysen, frysar, frysarna = freezer
en diskmaskin, diskmaskinen, diskmaskiner, diskmaskinerna = dishwasher

# Vanliga ord | Common words | ⭐
en bil, bilen, bilar, bilarna = car
en katt, katten, katter, katterna = cat
ett hus, huset, hus, husen = house
ett äpple, äpplet, äpplen, äpplena = apple
ett träd, trädet, träd, träden = tree
en bok, boken, böcker, böckerna = book
en stol, stolen, stolar, stolarna = chair
ett glas, glaset, glas, glasen = glass
ett bord, bordet, bord, borden = table

# Klassrummet | The classroom | 🏫
en gardin, gardinen, gardiner, gardinerna = curtain
en bänk, bänken, bänkar, bänkarna = desk/school desk/bench
ett kuvert, kuvertet, kuvert, kuverten = envelope
ett golv, golvet, golv, golven = floor
en tejprulle/en tejp, tejprullen/tejpen, tejprullar/tejper, tejprullarna/tejperna = roll of tape/tape/sticky tape
en elev, eleven, elever, eleverna = pupil/student
en karta, kartan, kartor, kartorna = map
en penna, pennan, pennor, pennorna = pen/pencil
ett block, blocket, block, blocken = notepad/pad/notebook
en mus, musen, möss, mössen = mouse
ett suddgummi, suddgummit, suddgummin, suddgummina = rubber/eraser
en lärare, läraren, lärare, lärarna = teacher
ett tangentbord, tangentbordet, tangentbord, tangentborden = keyboard
en papperskorg, papperskorgen, papperskorgar, papperskorgarna = wastepaper basket/wastebasket/bin
en klocka, klockan, klockor, klockorna = clock/watch
ett fönster, fönstret, fönster, fönstren = window
en stol, stolen, stolar, stolarna = chair
en whiteboard, whiteboarden, whiteboardar/whiteboards, whiteboardarna/whiteboardsen = whiteboard
en linjal, linjalen, linjaler, linjalerna = ruler
en dator, datorn, datorer, datorerna = computer
en kateder, katedern, katedrar, katedrarna = teacher's desk/lectern
en väska, väskan, väskor, väskorna = bag/schoolbag
ett frimärke, frimärket, frimärken, frimärkena = stamp
en bok, boken, böcker, böckerna = book

# Frågor om dig | Questions about you | 💬 | fras
Vad heter du? = What's your name?/What is your name?
Hur mår du? = How are you?
Hur gammal är du? = How old are you?
Var bor du? = Where do you live?
Vad heter dina föräldrar? = What are your parents' names?/What are your parents called?
Har du några syskon? = Do you have any siblings?/Do you have any brothers or sisters?
Vad heter de? = What are their names?/What are they called?
Har du flickvän eller pojkvän? = Do you have a girlfriend or boyfriend?/Do you have a girlfriend or a boyfriend?
Arbetar du? = Do you work?/Are you working?

# Svar (förslag) | Answers (suggestions) | 🗨️ | fras
Jag heter Sara. = My name is Sara./I'm Sara./I am Sara.
Jag mår bra, tack. = I'm fine, thanks./I am fine, thank you./I'm fine, thank you./I'm good, thanks.
Jag är tjugofem år gammal./Jag är 25 år gammal./Jag är 25 år. = I'm twenty-five years old./I am 25 years old./I'm 25.
Jag bor i Göteborg. = I live in Gothenburg./I live in Göteborg.
Mina föräldrar heter Anna och Omar. = My parents' names are Anna and Omar./My parents are called Anna and Omar.
Ja, jag har en bror och en syster. = Yes, I have a brother and a sister.
De heter Lina och Adam. = Their names are Lina and Adam./They are called Lina and Adam.
Nej, jag har ingen pojkvän. = No, I don't have a boyfriend./No, I do not have a boyfriend.
Ja, jag arbetar som lärare. = Yes, I work as a teacher.
Nej, jag studerar. = No, I study./No, I'm studying./No, I am a student.

# Vädret | The weather | 🌦️ | fras
Det är kallt. = It's cold./It is cold.
Det blåser. = It's windy./It is windy.
Det snöar. = It's snowing./It is snowing.
Det är varmt. = It's warm./It is warm./It's hot.
Det regnar. = It's raining./It is raining.
Det är molnigt. = It's cloudy./It is cloudy.
Det åskar. = It's thundering./There's thunder./There is thunder./There's a thunderstorm.
Det är soligt. = It's sunny./It is sunny.

# Räkneord | Numbers | 🔢 | fras
fem = 5/five
sju = 7/seven
nio = 9/nine
tolv = 12/twelve
tretton = 13/thirteen
fjorton = 14/fourteen
arton = 18/eighteen
tjugotre = 23/twenty-three/twenty three
trettio = 30/thirty
trettiotvå = 32/thirty-two/thirty two
fyrtio = 40/forty
femtionio = 59/fifty-nine/fifty nine
sjuttio = 70/seventy
åttio = 80/eighty
nittiosex = 96/ninety-six/ninety six
tvåhundrasexton/två hundra sexton = 216/two hundred and sixteen/two hundred sixteen
trehundraelva/tre hundra elva = 311/three hundred and eleven/three hundred eleven
fyrahundraett/fyra hundra ett = 401/four hundred and one/four hundred one
sexhundra/sex hundra = 600/six hundred
niohundrafyra/nio hundra fyra = 904/nine hundred and four/nine hundred four
tvåtusen/två tusen = 2000/2 000/two thousand
sjutusenfjorton/sju tusen fjorton/sjutusen fjorton = 7014/7 014/seven thousand and fourteen/seven thousand fourteen
åttatusen/åtta tusen = 8000/8 000/eight thousand

# Ordningstal | Ordinal numbers | 🥇 | fras
första = 1st/first
andra = 2nd/second
tredje = 3rd/third
fjärde = 4th/fourth
femte = 5th/fifth
sjätte = 6th/sixth
sjunde = 7th/seventh
åttonde = 8th/eighth
nionde = 9th/ninth
tionde = 10th/tenth
elfte = 11th/eleventh
tolfte = 12th/twelfth
trettonde = 13th/thirteenth
fjortonde = 14th/fourteenth
femtonde = 15th/fifteenth
sextonde = 16th/sixteenth
sjuttonde = 17th/seventeenth
artonde = 18th/eighteenth
nittonde = 19th/nineteenth
tjugonde = 20th/twentieth
tjugoförsta = 21st/twenty-first/twenty first
trettionde = 30th/thirtieth
hundrade = 100th/hundredth/one hundredth

# Årstider | Seasons | 🍂 | fras
vår = spring
sommar = summer
höst = autumn/fall
vinter = winter

# Månader | Months | 📅 | fras
januari = January
februari = February
mars = March
april = April
maj = May
juni = June
juli = July
augusti = August
september = September
oktober = October
november = November
december = December

# Veckodagar | Days of the week | 🗓️ | fras
måndag = Monday
tisdag = Tuesday
onsdag = Wednesday
torsdag = Thursday
fredag = Friday
lördag = Saturday
söndag = Sunday
`;
