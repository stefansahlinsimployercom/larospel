// Spår: Spelteori – känn igen vilken mekanism som slår till. Sorteringsmotorn (sort.js), långsamma kort (långa texter).
(window.TRACKS ||= []).push({
  id: 'spelteori', name: 'Spelteori', icon: '♟️', type: 'sort',
  sets: [
    { id: 'mekanismer', name: 'Vilken mekanism slår till?', icon: '♟️', speed: 0.35,
      desc: 'Spelteori handlar om situationer där det som är bäst för dig beror på vad andra gör. Några få mönster dyker upp överallt – i ekonomi, politik, natur och vardag. Sortera situationen till rätt mönster.',
      baskets: [
        { id: 'fangar', name: 'Fångarnas dilemma', icon: '🔒' }, { id: 'allmanning', name: 'Allmänningens tragedi', icon: '🐄' },
        { id: 'fripass', name: 'Fripassagerare', icon: '🎫' }, { id: 'kyckling', name: 'Kycklingrace', icon: '🐔' },
        { id: 'samordning', name: 'Samordningsproblem', icon: '🤝' }, { id: 'signal', name: 'Signalering', icon: '🦚' },
      ],
      items: [
        { n: 'Två bensinmackar sänker priset för att ta kunder av varandra – båda tjänar mindre än om ingen sänkt.', e: '⛽', b: 'fangar', why: 'Fångarnas dilemma: var och en tjänar på att sänka – men om båda gör det förlorar båda.' },
        { n: 'Två länder rustar upp av rädsla för varandra – båda blir fattigare och inte säkrare.', e: '🛡️', b: 'fangar', why: 'Fångarnas dilemma (kapprustning): att rusta är "bäst" oavsett vad den andra gör – tills båda gjort det.' },
        { n: 'Alla fiskebåtar fiskar så mycket de kan – snart är fisken slut för alla.', e: '🐟', b: 'allmanning', why: 'Allmänningens tragedi: en gemensam resurs överutnyttjas när varje användare bara bär en liten del av kostnaden.' },
        { n: 'Kontorets gemensamma kylskåp blir fullt av gammal mat som ingen tar ansvar för.', e: '🧊', b: 'allmanning', why: 'Allmänningens tragedi i liten skala: det gemensamma vårdas av ingen.' },
        { n: 'I grupparbetet gör en person nästan ingenting – men får samma betyg.', e: '📚', b: 'fripass', why: 'Fripassagerare: man får del av nyttan utan att bidra.' },
        { n: 'Alla vill ha bra vägar och försvar – men ingen vill betala skatt för det själv.', e: '🛣️', b: 'fripass', why: 'Fripassagerarproblemet: kollektiva nyttigheter kan man inte stänga ute någon från – därför finansieras de gemensamt.' },
        { n: 'Två bilar kör rakt mot varandra – den som väjer först har "förlorat".', e: '🚗', b: 'kyckling', why: 'Kycklingracet: båda vill att den andra ger med sig – men om ingen gör det blir det katastrof.' },
        { n: 'Två parter i en konflikt hotar att inte ge med sig – den som verkar mest beslutsam vinner.', e: '⚔️', b: 'kyckling', why: 'Kycklingrace: trovärdiga hot och att "binda sig" blir viktigare än att ha rätt.' },
        { n: 'Alla måste köra på samma sida av vägen – vilken sida spelar mindre roll.', e: '🚦', b: 'samordning', why: 'Samordningsproblem: alla vinner på att välja samma sak. Sverige bytte till höger 1967.' },
        { n: 'Två vänner vill ses men har glömt att bestämma var – båda går till "det vanliga stället".', e: '☕', b: 'samordning', why: 'Samordning: man väljer det som sticker ut som naturligt (en "Schelling-punkt").' },
        { n: 'En påfågel har en enorm, opraktisk stjärt – som visar att den är frisk nog att bära den.', e: '🦚', b: 'signal', why: 'Signalering: bara den som verkligen har egenskapen har råd med den dyra signalen.' },
        { n: 'Ett företag ger lång garanti – ett sätt att visa att produkten håller.', e: '🧾', b: 'signal', why: 'Signalering: en garanti är dyr bara för den vars produkt går sönder – därför är den trovärdig.' },
      ] },
  ],
});
