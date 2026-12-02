// Geografi: regioner och deras huvudstäder (läggs till i kartspelet). Plats: { n, lat, lon, r: radie i km }.
window.TRACKS.find(t => t.id === 'geografi').categories.push(
  {
    id: 'lan', name: 'Sveriges län – residensstäder', icon: '🏛️',
    places: [
      { n: 'Stockholm (Stockholms län)', lat: 59.33, lon: 18.07, r: 15 }, { n: 'Uppsala (Uppsala län)', lat: 59.86, lon: 17.64, r: 10 },
      { n: 'Nyköping (Södermanlands län)', lat: 58.75, lon: 17.01, r: 8 }, { n: 'Linköping (Östergötlands län)', lat: 58.41, lon: 15.62, r: 10 },
      { n: 'Jönköping (Jönköpings län)', lat: 57.78, lon: 14.16, r: 10 }, { n: 'Växjö (Kronobergs län)', lat: 56.88, lon: 14.81, r: 8 },
      { n: 'Kalmar (Kalmar län)', lat: 56.66, lon: 16.36, r: 8 }, { n: 'Visby (Gotlands län)', lat: 57.64, lon: 18.30, r: 8 },
      { n: 'Karlskrona (Blekinge län)', lat: 56.16, lon: 15.59, r: 8 }, { n: 'Malmö (Skåne län)', lat: 55.60, lon: 13.00, r: 10 },
      { n: 'Halmstad (Hallands län)', lat: 56.67, lon: 12.86, r: 8 }, { n: 'Göteborg (Västra Götalands län)', lat: 57.71, lon: 11.97, r: 12 },
      { n: 'Karlstad (Värmlands län)', lat: 59.40, lon: 13.50, r: 8 }, { n: 'Örebro (Örebro län)', lat: 59.27, lon: 15.21, r: 8 },
      { n: 'Västerås (Västmanlands län)', lat: 59.61, lon: 16.55, r: 8 }, { n: 'Falun (Dalarnas län)', lat: 60.61, lon: 15.63, r: 8 },
      { n: 'Gävle (Gävleborgs län)', lat: 60.67, lon: 17.14, r: 8 }, { n: 'Härnösand (Västernorrlands län)', lat: 62.63, lon: 17.94, r: 8 },
      { n: 'Östersund (Jämtlands län)', lat: 63.18, lon: 14.64, r: 8 }, { n: 'Umeå (Västerbottens län)', lat: 63.83, lon: 20.26, r: 8 },
      { n: 'Luleå (Norrbottens län)', lat: 65.58, lon: 22.15, r: 8 },
    ],
  },
  {
    id: 'tyskland', name: 'Tysklands förbundsländer – huvudstäder', icon: '🏰',
    places: [
      { n: 'Berlin (Berlin)', lat: 52.52, lon: 13.40, r: 15 }, { n: 'Hamburg (Hamburg)', lat: 53.55, lon: 9.99, r: 12 },
      { n: 'Bremen (Bremen)', lat: 53.08, lon: 8.80, r: 10 }, { n: 'Hannover (Niedersachsen)', lat: 52.37, lon: 9.73, r: 10 },
      { n: 'Kiel (Schleswig-Holstein)', lat: 54.32, lon: 10.13, r: 8 }, { n: 'Schwerin (Mecklenburg-Vorpommern)', lat: 53.63, lon: 11.41, r: 8 },
      { n: 'Potsdam (Brandenburg)', lat: 52.39, lon: 13.06, r: 8 }, { n: 'Magdeburg (Sachsen-Anhalt)', lat: 52.13, lon: 11.63, r: 8 },
      { n: 'Dresden (Sachsen)', lat: 51.05, lon: 13.74, r: 10 }, { n: 'Erfurt (Thüringen)', lat: 50.98, lon: 11.03, r: 8 },
      { n: 'Düsseldorf (Nordrhein-Westfalen)', lat: 51.23, lon: 6.78, r: 10 }, { n: 'Mainz (Rheinland-Pfalz)', lat: 49.99, lon: 8.27, r: 8 },
      { n: 'Wiesbaden (Hessen)', lat: 50.08, lon: 8.24, r: 8 }, { n: 'Saarbrücken (Saarland)', lat: 49.24, lon: 6.99, r: 8 },
      { n: 'Stuttgart (Baden-Württemberg)', lat: 48.78, lon: 9.18, r: 10 }, { n: 'München (Bayern)', lat: 48.14, lon: 11.58, r: 12 },
    ],
  },
);
