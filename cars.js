'use strict';

// Prices are reference prices from the linked Romanian market sources, not live offers.
const cars = [
  {
    id: 'nissan-juke-ndesign', name: 'Nissan Juke', version: 'N-Design 1.0 DIG-T 114 DCT', category: 'benzină',
    engine: '1.0 turbo benzină · 114 CP', transmission: 'automată', body: 'SUV',
    price: 30660, promo: { price: 23660, until: '2026-12-31' }, consumption: '6,0 l/100 km · WLTP mixt, reper pentru N-Design DCT', seats: 5, size: 'mică', power: 114,
    confirmedFeatures: ['climate', 'heatedWheel', 'multimedia', 'camera360'],
    comfortEquipment: 'Climatizare automată, volan încălzit și sistem audio Bose, conform ofertei Nissan.',
    description: 'Crossover compact pe benzină, cu cutie automată și cameră 360°.',
    details: 'N-Design include navigație, volan și parbriz încălzite. Consumul este indicat de o fișă europeană pentru această versiune.',
    caveat: 'Promoția până la 31.12.2026 este orientativă, pentru persoane fizice și dealeri participanți, în limita stocului; vopseaua metalizată este suplimentară. Scaunele încălzite nu sunt confirmate.',
    source: 'https://www.nissan.ro/promotii/oferte.html', sourceName: 'Nissan România · ofertă Juke',
    extraSource: 'https://www.largus.fr/fiche-technique/Nissan/Juke/II+F16/2026/SUV+5+Portes/10+DIG-T+114ch+N-Design+DCT7+2026-2975527.html', extraSourceName: 'L’argus · consum Juke'
  },
  {
    id: 'nissan-qashqai-manual', name: 'Nissan Qashqai', version: 'Acenta 1.3 mild hybrid 138 manuală', category: 'mild hybrid',
    engine: '1.3 benzină mild hybrid · 138 CP · 2WD', transmission: 'manuală', body: 'SUV',
    price: 30990, promo: { price: 25190, until: '2026-12-31' }, consumption: '6,3–6,5 l/100 km · WLTP mixt', seats: 5, size: 'medie', power: 138,
    confirmedFeatures: ['climate', 'multimedia'], confirmedSafety: ['aeb', 'camera', 'blindspot', 'parkingSensors', 'trafficSigns'],
    comfortEquipment: 'Climatizare automată pe două zone și cameră spate.',
    description: 'SUV mild hybrid cu cutie manuală și tracțiune față, fără încărcare la priză.',
    details: 'Acenta include multimedia de 12,3", cameră și senzori spate; consumul este intervalul indicat de Nissan pentru motorizare.',
    caveat: 'Promoția până la 31.12.2026 este orientativă, pentru persoane fizice și dealeri participanți, în limita stocului; vopseaua metalizată este suplimentară.',
    source: 'https://www.nissan.ro/promotii/oferte.html', sourceName: 'Nissan România · ofertă Qashqai',
    extraSource: 'https://www.nissan.ro/gama/modele/noul-qashqai/pret-specificatii.html', extraSourceName: 'Nissan România · specificații Qashqai'
  },
  {
    id: 'nissan-qashqai-auto', name: 'Nissan Qashqai', version: 'Acenta 1.3 mild hybrid 156 X-Tronic', category: 'mild hybrid',
    engine: '1.3 benzină mild hybrid · 156 CP · 2WD', transmission: 'automată', body: 'SUV',
    price: 34100, consumption: '6,3–6,4 l/100 km · WLTP mixt', seats: 5, size: 'medie', power: 156,
    confirmedFeatures: ['climate', 'multimedia'], confirmedSafety: ['camera', 'parkingSensors'],
    comfortEquipment: 'Climatizare automată pe două zone și cameră spate, conform echipării Acenta.',
    description: 'Qashqai mild hybrid cu transmisie automată X-Tronic și tracțiune față.',
    details: 'Motor de 156 CP, fără încărcare la priză; prețul de listă este un reper publicat în septembrie 2026.',
    caveat: 'Verifică oferta actuală și dotările pentru motorul selectat; prețul nu este o ofertă live.',
    source: 'https://carvolo.ro/nissan-qashqai-ce-motorizare-alegi/', sourceName: 'Carvolo · prețuri Qashqai septembrie 2026',
    extraSource: 'https://www.nissan.ro/gama/modele/noul-qashqai/pret-specificatii.html', extraSourceName: 'Nissan România · specificații Qashqai'
  },
  {
    id: 'nissan-qashqai-epower', name: 'Nissan Qashqai', version: 'Acenta e-POWER 188', category: 'full hybrid',
    engine: '1.5 benzină e-POWER full hybrid · 188 CP · 2WD', transmission: 'automată', body: 'SUV',
    price: 40150, consumption: '5,2–5,3 l/100 km · WLTP mixt', seats: 5, size: 'medie', power: 188,
    confirmedFeatures: ['climate', 'multimedia'], confirmedSafety: ['camera', 'parkingSensors'],
    comfortEquipment: 'Climatizare automată pe două zone și cameră spate, conform echipării Acenta.',
    description: 'SUV full hybrid e-POWER, automat, fără încărcare la priză.',
    details: 'Motorul pe benzină generează energie pentru propulsia electrică. Prețul de listă este un reper publicat în septembrie 2026.',
    caveat: 'Verifică oferta actuală și dotările pentru motorizarea e-POWER; consumul real diferă de WLTP.',
    source: 'https://carvolo.ro/nissan-qashqai-ce-motorizare-alegi/', sourceName: 'Carvolo · prețuri Qashqai septembrie 2026',
    extraSource: 'https://www.nissan.ro/gama/modele/noul-qashqai/pret-specificatii.html', extraSourceName: 'Nissan România · specificații Qashqai'
  },
  {
    id: 'nissan-xtrail-awd', name: 'Nissan X-Trail', version: 'Acenta e-4ORCE 211 4WD, 5 locuri', category: 'full hybrid',
    engine: '1.5 benzină e-POWER full hybrid · 211 CP · 4WD', transmission: 'automată', body: 'SUV',
    price: 43490, promo: { price: 36690, until: '2026-12-31' }, consumption: '6,2–6,5 l/100 km · WLTP mixt', seats: 5, size: 'mare', power: 211, bootLitres: 482,
    confirmedFeatures: ['awd', 'climate', 'multimedia', 'wirelessCharge'],
    confirmedSafety: ['aeb', 'lane', 'camera', 'blindspot', 'crossTraffic', 'parkingSensors', 'driverMonitor', 'trafficSigns', 'isofix'],
    comfortEquipment: 'Climatizare automată pe două zone și cameră spate, conform Nissan.',
    description: 'SUV full hybrid cu 211 CP și tracțiune integrală electrică, fără încărcare la priză.',
    details: 'Versiunea Acenta cu 5 locuri are senzori față/spate și încărcare wireless. Motorul termic generează energia pentru propulsie.',
    caveat: 'Promoția până la 31.12.2026 este orientativă, pentru persoane fizice și dealeri participanți, în limita stocului; vopseaua metalizată este suplimentară. Scaunele încălzite nu sunt confirmate.',
    source: 'https://www.nissan.ro/promotii/oferte.html', sourceName: 'Nissan România · ofertă X-Trail',
    extraSource: 'https://www.nissan.ro/gama/modele/x-trail/pret-specificatii-noul-xtrail.html', extraSourceName: 'Nissan România · specificații X-Trail'
  },
  {
    id: 'renault-captur-gpl', name: 'Renault Captur', version: 'techno ECO-G 120', category: 'GPL',
    engine: 'benzină + GPL · 120 CP', transmission: 'manuală', body: 'SUV',
    price: 24150, consumption: 'consumul: verifică fișa configurației', seats: 5, size: 'mică', power: 120,
    confirmedFeatures: ['climate', 'multimedia'], confirmedSafety: ['lane', 'camera', 'parkingSensors', 'driverMonitor', 'trafficSigns', 'isofix'],
    comfortEquipment: 'Climatizare automată și cameră spate în echiparea techno.',
    description: 'Crossover cu alimentare GPL și benzină și transmisie manuală.',
    details: 'Echiparea techno include climatizare automată și multimedia; verifică dotările pentru motorizarea selectată.',
    caveat: 'Scaunele încălzite sunt în pachetul de iarnă opțional, neincluse în prețul de bază; confirmă echiparea și oferta.',
    source: 'https://www.renault.ro/vehicule-hibride/captur-e-tech-hybrid/versiuni-preturi.html?gradeCode=ENS_MDL2PSL1', sourceName: 'Renault România · Captur techno'
  },
  {
    id: 'renault-captur-mhev', name: 'Renault Captur', version: 'techno mild hybrid 140 EDC', category: 'mild hybrid',
    engine: '1.3 benzină mild hybrid · 140 CP', transmission: 'automată', body: 'SUV',
    price: 27350, consumption: '6,0–6,1 l/100 km · WLTP mixt', seats: 5, size: 'mică', power: 140,
    confirmedFeatures: ['climate', 'multimedia'], confirmedSafety: ['lane', 'camera', 'adaptiveCruise', 'parkingSensors', 'driverMonitor', 'trafficSigns', 'isofix'],
    comfortEquipment: 'Climatizare automată și pilot adaptiv, conform echipării techno.',
    description: 'Crossover mild hybrid automat, fără încărcare la priză.',
    details: 'Transmisie automată cu dublu ambreiaj, cameră spate și senzori de parcare.',
    caveat: 'Scaunele încălzite sunt în pachetul de iarnă opțional; consumul este din fișa unui exemplar. Confirmă prețul și dotările.',
    source: 'https://www.renault.ro/vehicule-hibride/captur-e-tech-hybrid/versiuni-preturi.html?gradeCode=ENS_MDL2PSL1', sourceName: 'Renault România · Captur techno',
    extraSource: 'https://vanzaribusiness.renault.ro/autoturisme-captur-techno-vf1rjb00576844105.html', extraSourceName: 'Renault · fișă Captur 140 EDC'
  },
  {
    id: 'renault-captur-hev', name: 'Renault Captur', version: 'techno E-Tech full hybrid 160', category: 'full hybrid',
    engine: 'benzină E-Tech full hybrid · 160 CP', transmission: 'automată', body: 'SUV',
    price: 28000, consumption: 'consumul: verifică fișa configurației', seats: 5, size: 'mică', power: 160,
    confirmedFeatures: ['climate', 'multimedia'], confirmedSafety: ['lane', 'camera', 'parkingSensors', 'driverMonitor', 'trafficSigns', 'isofix'],
    comfortEquipment: 'Climatizare automată și cameră spate în echiparea techno.',
    description: 'Crossover full hybrid automat, fără încărcare la priză.',
    details: 'Transmisie multimodală E-Tech; echiparea techno include climatizare automată și multimedia.',
    caveat: 'Pachetul de iarnă este opțional; verifică dotările pentru această motorizare și consumul în fișa vehiculului.',
    source: 'https://www.renault.ro/vehicule-hibride/captur-e-tech-hybrid/versiuni-preturi.html?gradeCode=ENS_MDL2PSL1', sourceName: 'Renault România · Captur techno'
  },
  {
    id: 'renault-symbioz-gpl', name: 'Renault Symbioz', version: 'evolution ECO-G 120', category: 'GPL',
    engine: 'benzină + GPL · 120 CP', transmission: 'manuală', body: 'SUV',
    price: 24600, consumption: 'consumul: verifică fișa configurației', seats: 5, size: 'medie', power: 120,
    confirmedFeatures: ['climate', 'multimedia'], confirmedSafety: ['lane', 'camera', 'parkingSensors', 'driverMonitor', 'trafficSigns', 'isofix'],
    comfortEquipment: 'Climatizare automată și cameră spate în echiparea evolution.',
    description: 'SUV de familie cu alimentare GPL și benzină și cutie manuală.',
    details: 'Echiparea evolution include climatizare automată, multimedia și asistență la parcare spate.',
    caveat: 'Scaunele încălzite sunt opționale. Verifică prețul și datele pentru configurația comandată.',
    source: 'https://www.renault.ro/vehicule-hibride/symbioz/versiuni-preturi.html?gradeCode=ENS_MDL3P1', sourceName: 'Renault România · Symbioz evolution'
  },
  {
    id: 'renault-symbioz-mhev-manual', name: 'Renault Symbioz', version: 'evolution mild hybrid 140 manuală', category: 'mild hybrid',
    engine: 'benzină mild hybrid · 140 CP', transmission: 'manuală', body: 'SUV',
    price: 25750, consumption: '5,9–6,1 l/100 km · WLTP mixt, orientativ', seats: 5, size: 'medie', power: 140,
    confirmedFeatures: ['climate', 'multimedia'], confirmedSafety: ['lane', 'camera', 'parkingSensors', 'driverMonitor', 'trafficSigns', 'isofix'],
    comfortEquipment: 'Climatizare automată și cameră spate în echiparea evolution.',
    description: 'SUV mild hybrid cu cutie manuală și fără încărcare la priză.',
    details: 'Echiparea evolution include multimedia și asistență la parcare spate.',
    caveat: 'Scaunele încălzite sunt opționale; intervalul WLTP este orientativ și depinde de echipare.',
    source: 'https://www.renault.ro/vehicule-hibride/symbioz/versiuni-preturi.html?gradeCode=ENS_MDL3P1', sourceName: 'Renault România · Symbioz evolution',
    extraSource: 'https://technocars.ro/renault-symbioz-preturi-motorizari-gpl-si-hibride-consum-si-dotari/', extraSourceName: 'TechnoCars · consum Symbioz'
  },
  {
    id: 'renault-symbioz-hev', name: 'Renault Symbioz', version: 'evolution E-Tech full hybrid 160', category: 'full hybrid',
    engine: '1.8 benzină E-Tech full hybrid · 160 CP', transmission: 'automată', body: 'SUV',
    price: 28900, consumption: '4,4–4,5 l/100 km · WLTP mixt, orientativ', seats: 5, size: 'medie', power: 160,
    confirmedFeatures: ['climate', 'multimedia'], confirmedSafety: ['lane', 'camera', 'parkingSensors', 'driverMonitor', 'trafficSigns', 'isofix'],
    comfortEquipment: 'Climatizare automată și cameră spate în echiparea evolution.',
    description: 'SUV full hybrid automat, fără încărcare la priză.',
    details: 'E-Tech cu transmisie multimodală și sistem multimedia OpenR Link.',
    caveat: 'Scaunele încălzite sunt opționale; intervalul WLTP este orientativ și depinde de echipare. Confirmă oferta la dealer.',
    source: 'https://www.renault.ro/vehicule-hibride/symbioz/versiuni-preturi.html?gradeCode=ENS_MDL3P1', sourceName: 'Renault România · Symbioz evolution',
    extraSource: 'https://vanzari.renault.ro/autoturisme-symbioz-evolution-vf1rjb00678139334.html', extraSourceName: 'Renault · fișă Symbioz E-Tech'
  },
  {
    id: 'renault-symbioz-mhev-auto', name: 'Renault Symbioz', version: 'techno mild hybrid 140 BVA', category: 'mild hybrid',
    engine: 'benzină mild hybrid · 140 CP', transmission: 'automată', body: 'SUV',
    price: 30350, consumption: '6,0–6,1 l/100 km · WLTP mixt, orientativ', seats: 5, size: 'medie', power: 140,
    confirmedFeatures: ['climate', 'multimedia'], confirmedSafety: ['lane', 'camera', 'adaptiveCruise', 'parkingSensors', 'driverMonitor', 'trafficSigns', 'isofix'],
    comfortEquipment: 'Climatizare automată și pilot adaptiv în echiparea techno.',
    description: 'SUV mild hybrid automat, cu transmisie dublu ambreiaj.',
    details: 'Techno include cameră spate, multimedia și asistență la parcare.',
    caveat: 'Pachetul de iarnă, plafonul panoramic și hayonul electric sunt opționale; verifică oferta și consumul exact.',
    source: 'https://www.renault.ro/vehicule-hibride/symbioz/versiuni-preturi.html?gradeCode=ENS_MDL2P1', sourceName: 'Renault România · Symbioz techno',
    extraSource: 'https://technocars.ro/renault-symbioz-preturi-motorizari-gpl-si-hibride-consum-si-dotari/', extraSourceName: 'TechnoCars · consum Symbioz'
  },
  {
    id: 'renault-austral-mhev', name: 'Renault Austral', version: 'esprit Alpine mild hybrid 150 auto', category: 'mild hybrid',
    engine: 'benzină mild hybrid · 150 CP', transmission: 'automată', body: 'SUV',
    price: 36850, consumption: 'consumul: verifică fișa configurației', seats: 5, size: 'mare', power: 150,
    confirmedFeatures: ['climate', 'heated', 'heatedWheel', 'multimedia', 'electricSeats', 'electricTailgate', 'wirelessCharge'],
    confirmedSafety: ['aeb', 'lane', 'camera', 'adaptiveCruise', 'blindspot', 'parkingSensors', 'driverMonitor', 'trafficSigns', 'isofix'],
    comfortEquipment: 'Scaune față și volan încălzite, scaune electrice și climatizare automată.',
    description: 'SUV mild hybrid cu cutie automată CVT și echipare esprit Alpine.',
    details: 'Include hayon electric și încărcare wireless, conform listei echipării.',
    caveat: 'Plafonul panoramic și pachetul cu camere suplimentare sunt opționale; verifică lista exactă pentru motorizarea aleasă.',
    source: 'https://www.renault.ro/vehicule-hibride/renault-austral-2025/versiuni-preturi.html?gradeCode=ENS_MDL2PSP1', sourceName: 'Renault România · Austral esprit Alpine'
  },
  {
    id: 'renault-austral-hev', name: 'Renault Austral', version: 'esprit Alpine E-Tech full hybrid 200', category: 'full hybrid',
    engine: 'benzină E-Tech full hybrid · 200 CP', transmission: 'automată', body: 'SUV',
    price: 40650, consumption: 'consumul: verifică fișa configurației', seats: 5, size: 'mare', power: 200,
    confirmedFeatures: ['climate', 'heated', 'heatedWheel', 'multimedia', 'electricSeats', 'electricTailgate', 'wirelessCharge'],
    confirmedSafety: ['aeb', 'lane', 'camera', 'adaptiveCruise', 'blindspot', 'parkingSensors', 'driverMonitor', 'trafficSigns', 'isofix'],
    comfortEquipment: 'Scaune față și volan încălzite, scaune electrice și climatizare automată.',
    description: 'SUV full hybrid de 200 CP cu cutie automată multimodală.',
    details: 'Echiparea esprit Alpine include hayon electric și încărcare wireless; nu necesită încărcare la priză.',
    caveat: 'Plafonul panoramic și pachetul cu camere suplimentare sunt opționale; verifică lista exactă pentru motorizarea aleasă.',
    source: 'https://www.renault.ro/vehicule-hibride/renault-austral-2025/versiuni-preturi.html?gradeCode=ENS_MDL2PSP1', sourceName: 'Renault România · Austral esprit Alpine'
  },
  {
    id: 'renault5-electric', name: 'Renault 5', version: 'Roland Garros E-Tech 150 comfort range', category: 'electrică',
    engine: 'electric · 150 CP · baterie 52 kWh', transmission: 'automată', body: 'hatchback',
    price: 35150, consumption: 'până la 430 km autonomie WLTP mixtă, în funcție de echipare', rangeWltp: 430, seats: 5, size: 'mică', power: 150,
    confirmedFeatures: ['climate', 'heated', 'heatedWheel', 'multimedia', 'wirelessCharge'],
    confirmedSafety: ['lane', 'camera', 'adaptiveCruise', 'driverMonitor', 'trafficSigns', 'isofix'],
    comfortEquipment: 'Scaune față și volan încălzite, pompă de căldură și climatizare automată.',
    description: 'Hatchback electric compact de 150 CP cu baterie comfort range.',
    details: 'Echiparea Roland Garros include navigație, pilot adaptiv și cameră spate; încărcare DC de până la 100 kW conform Renault.',
    caveat: 'Autonomia reală depinde de temperatură, viteză și echipare; verifică prețul, numărul de locuri și disponibilitatea.',
    source: 'https://www.renault.ro/vehicule-electrice/renault-5/versiuni-preturi.html?gradeCode=ENS_MDL3P1', sourceName: 'Renault România · Renault 5 Roland Garros',
    extraSource: 'https://www.renault.ro/vehicule-electrice/renault5-roland-garros.html', extraSourceName: 'Renault România · bateria Renault 5'
  },
  {
    id: 'peugeot208-petrol', name: 'Peugeot 208', version: 'Style Turbo 100', category: 'benzină',
    engine: '1.2 turbo benzină · 100 CP', transmission: 'manuală', body: 'hatchback',
    price: 21200, consumption: '5,1 l/100 km · WLTP mixt indicat în configurator', seats: 5, size: 'mică', power: 100,
    description: 'Hatchback compact pe benzină cu cutie manuală.',
    details: 'Versiunea Style Turbo 100 este indicată în configuratorul Peugeot cu cutie manuală de șase trepte.',
    caveat: 'Prețul de configurator este un reper; verifică echiparea, dotările și oferta actuală la dealer.',
    source: 'https://www.peugeot.ro/modele/208/configurator-peugeot-208.html/Motorizari', sourceName: 'Peugeot România · configurator 208'
  },
  {
    id: 'peugeot2008-petrol', name: 'Peugeot 2008', version: 'Style Turbo 100', category: 'benzină',
    engine: '1.2 turbo benzină · 100 CP', transmission: 'manuală', body: 'SUV',
    price: 23950, consumption: '5,7 l/100 km · WLTP mixt, orientativ', seats: 5, size: 'mică', power: 100,
    confirmedFeatures: ['climate', 'multimedia'], confirmedSafety: ['parkingSensors'],
    comfortEquipment: 'Climatizare automată și ecran multimedia, conform echipării Style.',
    description: 'Crossover compact pe benzină cu transmisie manuală.',
    details: 'Lista de prețuri pentru decembrie 2026 indică motor Turbo 100, cu distribuție pe lanț.',
    caveat: 'Datele din catalog pot fi în curs de aprobare; confirmă consumul, echiparea și prețul final la dealer.',
    source: 'https://technocars.ro/peugeot-2008-2026-pret-motorizari-consum-si-versiuni-recomandate/', sourceName: 'TechnoCars · listă și consum 2008',
    extraSource: 'https://www.peugeot.ro/modele/new-peugeot-2008/hybrid-petrol.html', extraSourceName: 'Peugeot România · echipare Style'
  },
  {
    id: 'peugeot2008-mhev110', name: 'Peugeot 2008', version: 'Style Hybrid 110 e-DCS6', category: 'mild hybrid',
    engine: '1.2 benzină mild hybrid 48 V · 110 CP', transmission: 'automată', body: 'SUV',
    price: 26950, consumption: '4,9 l/100 km · WLTP mixt, orientativ', seats: 5, size: 'mică', power: 110,
    confirmedFeatures: ['climate', 'multimedia'], confirmedSafety: ['parkingSensors'],
    comfortEquipment: 'Climatizare automată și ecran multimedia, conform echipării Style.',
    description: 'Crossover mild hybrid automat, fără încărcare la priză.',
    details: 'Sistem hibrid de 48 V și cutie automată electrificată cu dublu ambreiaj.',
    caveat: 'Datele din catalog pot fi în curs de aprobare; confirmă consumul, echiparea și prețul final la dealer.',
    source: 'https://technocars.ro/peugeot-2008-2026-pret-motorizari-consum-si-versiuni-recomandate/', sourceName: 'TechnoCars · listă și consum 2008',
    extraSource: 'https://www.peugeot.ro/modele/new-peugeot-2008/hybrid-petrol.html', extraSourceName: 'Peugeot România · echipare Style'
  },
  {
    id: 'peugeot2008-mhev145', name: 'Peugeot 2008', version: 'Style Hybrid 145 e-DCS6', category: 'mild hybrid',
    engine: '1.2 benzină mild hybrid 48 V · 145 CP', transmission: 'automată', body: 'SUV',
    price: 28200, consumption: '4,9 l/100 km · WLTP mixt, orientativ', seats: 5, size: 'mică', power: 145,
    confirmedFeatures: ['climate', 'multimedia'], confirmedSafety: ['parkingSensors'],
    comfortEquipment: 'Climatizare automată și ecran multimedia, conform echipării Style.',
    description: 'Crossover mild hybrid automat, cu 145 CP și fără încărcare la priză.',
    details: 'Motor Hybrid 145 și transmisie automată electrificată e-DCS6.',
    caveat: 'Datele din catalog pot fi în curs de aprobare; nu presupunem că opționalele unui exemplar de stoc sunt incluse.',
    source: 'https://technocars.ro/peugeot-2008-2026-pret-motorizari-consum-si-versiuni-recomandate/', sourceName: 'TechnoCars · listă și consum 2008',
    extraSource: 'https://www.peugeot.ro/modele/new-peugeot-2008/hybrid-petrol.html', extraSourceName: 'Peugeot România · echipare Style'
  },
  {
    id: 'peugeot3008-mhev', name: 'Peugeot 3008', version: 'Allure Hybrid 145 e-DCS6', category: 'mild hybrid',
    engine: '1.2 benzină mild hybrid 48 V · 145 CP', transmission: 'automată', body: 'SUV',
    price: 32600, consumption: '5,5–5,6 l/100 km · WLTP mixt', seats: 5, size: 'mare', power: 145, bootLitres: 520,
    description: 'SUV fastback mild hybrid automat, cu cinci locuri și portbagaj de 520 l.',
    details: 'Hybrid 145 folosește un sistem de 48 V și cutie automată e-DCS6, fără încărcare la priză.',
    caveat: 'Prețul este un reper de dealer; verifică dotările Allure, oferta și disponibilitatea.',
    source: 'https://peugeot.neomotors.ro/modele/3008/', sourceName: 'Neo Motors · preț și specificații 3008'
  },
  {
    id: 'peugeot3008-phev', name: 'Peugeot 3008', version: 'Allure Plug-in Hybrid 225 e-DCT7', category: 'plug-in hybrid',
    engine: '1.6 benzină plug-in hybrid · 225 CP', transmission: 'automată', body: 'SUV',
    price: 40950, consumption: '0,9–1,0 l/100 km · WLTP mixt ponderat; autonomie electrică de până la 97 km', seats: 5, size: 'mare', power: 225,
    description: 'SUV plug-in hybrid cu 225 CP și posibilitate de încărcare la priză.',
    details: 'Autonomia electrică indicată de dealer este de până la 97 km WLTP; bateria are 17,9 kWh.',
    caveat: 'Producție limitată conform dealerului. Consumul WLTP ponderat presupune încărcare regulată și poate fi mult mai mare cu bateria descărcată.',
    source: 'https://peugeot.neomotors.ro/modele/3008/', sourceName: 'Neo Motors · preț și specificații 3008'
  },
  {
    id: 'peugeot5008-mhev', name: 'Peugeot 5008', version: 'Allure Hybrid 145 e-DCS6, 7 locuri', category: 'mild hybrid',
    engine: '1.2 benzină mild hybrid 48 V · 145 CP', transmission: 'automată', body: 'SUV',
    price: 35750, consumption: '5,8–5,9 l/100 km · WLTP mixt', seats: 7, size: 'mare', power: 145, bootLitres: 259,
    description: 'SUV mild hybrid automat, cu șapte locuri și trei rânduri.',
    details: 'Portbagajul indicat de dealer este de 259 dm³ VDA cu toate cele șapte locuri ridicate.',
    caveat: 'Spațiul pentru bagaje scade cu toate locurile ocupate. Verifică prețul, dotările și disponibilitatea.',
    source: 'https://peugeot.neomotors.ro/modele/5008/', sourceName: 'Neo Motors · preț și specificații 5008',
    extraSource: 'https://www.autocritica.ro/showroom/peugeot/5008-facelift/1-2-mhev-136-e-dcs6-allure-pack-2/', extraSourceName: 'Autocritica · 5008 Allure Hybrid 145'
  },
  {
    id: 'peugeot408-mhev', name: 'Peugeot 408', version: 'Allure Hybrid 145 e-DCS6', category: 'mild hybrid',
    engine: '1.2 benzină mild hybrid 48 V · 145 CP', transmission: 'automată', body: 'liftback', bodyTypes: ['liftback', 'sedan'],
    price: 32950, consumption: '5,0–5,1 l/100 km · WLTP mixt', seats: 5, size: 'mare', power: 145,
    description: 'Fastback cu profil de sedan, mild hybrid automat, fără încărcare la priză.',
    details: 'Motor Hybrid 145 cu transmisie e-DCS6; caroseria fastback are hayon, nu portbagaj separat de sedan.',
    caveat: 'Prețul este un reper de dealer; verifică dotările și oferta actuală. Fastback-ul apare și la filtrul sedan datorită profilului.',
    source: 'https://peugeot.neomotors.ro/modele/408/', sourceName: 'Neo Motors · preț și specificații 408'
  },
  {
    id: 'duster-tribrid-awd', name: 'Dacia Duster', version: 'Journey tribrid 150 4x4', category: 'GPL', fuelTypes: ['GPL', 'mild hybrid'],
    engine: '1.2 benzină + GPL, mild hybrid · 150 CP · 4x4', transmission: 'automată', body: 'SUV',
    price: 29100, consumption: '7,2 l/100 km GPL sau 5,9–6,0 l/100 km benzină · WLTP mixt', seats: 5, size: 'medie', power: 150, towCapacity: 1500,
    confirmedFeatures: ['awd', 'climate', 'multimedia', 'wirelessCharge'],
    confirmedSafety: ['aeb', 'lane', 'camera', 'adaptiveCruise', 'parkingSensors', 'driverMonitor', 'isofix'],
    comfortEquipment: 'Climatizare automată și pilot adaptiv, conform echipării exemplarului.',
    description: 'SUV cu benzină, GPL și asistență electrică, transmisie automată și tracțiune integrală.',
    details: 'Tribrid 150 combină motorul 1.2 bi-carburant cu asistență electrică; puntea spate este antrenată electric. Nu necesită încărcare la priză. Journey include climatizare automată și multimedia.',
    caveat: 'Prețul de listă Journey este din octombrie 2026. Scaunele încălzite nu sunt confirmate pentru acest exemplar; verifică prețul și disponibilitatea la Dacia.',
    source: 'https://vanzari.dacia.ro/autoturisme-duster-journey-uu1djf01476986052.html', sourceName: 'Dacia România · Duster Journey tribrid 4x4',
    extraSource: 'https://lumeaauto.ro/masini-noi/dacia-duster/', extraSourceName: 'Lumea Auto · motorizări Duster'
  },
  {
    id: 'mazdacx5-awd', name: 'Mazda CX-5', version: 'Centre-Line 2.5 e-Skyactiv G AWD', category: 'mild hybrid',
    engine: '2.5 benzină mild hybrid · 141 CP · AWD', transmission: 'automată', body: 'SUV',
    price: 39440, consumption: 'consumul: verifică fișa configurației', seats: 5, size: 'mare', power: 141,
    confirmedFeatures: ['awd', 'climate', 'heated', 'heatedWheel', 'multimedia', 'electricSeats', 'headUp', 'electricTailgate', 'wirelessCharge'],
    confirmedSafety: ['aeb', 'lane', 'camera', 'adaptiveCruise', 'blindspot', 'crossTraffic', 'parkingSensors', 'driverMonitor', 'trafficSigns', 'isofix'],
    comfortEquipment: 'Climatizare automată pe două zone și scaune față încălzite, conform ofertei dealerului.',
    description: 'SUV cu motor pe benzină de 2,5 litri asistat electric, transmisie automată și tracțiune integrală.',
    details: 'Centre-Line include navigație, scaun șofer electric, hayon electric și volan încălzit. Prețul de listă este cel al exemplarului cu vopsea opțională.',
    caveat: 'Exemplarul era în producție; prețul promoțional al dealerului și disponibilitatea trebuie confirmate. Motorul mild hybrid nu se încarcă la priză.',
    source: 'https://radacini.ro/stoc/detaliu/mazda-cx-5%202026-suv-centre-line%204g-benzina%20mild%20hybrid-awd%20e-skyactiv%20g%202%2c5l/7812899', sourceName: 'Rădăcini · CX-5 Centre-Line AWD'
  },
  {
    id: 'mazdacx5-exclusive-awd', name: 'Mazda CX-5', version: 'Exclusive-Line 2.5 e-Skyactiv G AWD', category: 'mild hybrid',
    engine: '2.5 benzină mild hybrid · 141 CP · AWD', transmission: 'automată', body: 'SUV',
    price: 41340, consumption: 'consumul: verifică fișa configurației', seats: 5, size: 'mare', power: 141,
    confirmedFeatures: ['awd', 'climate', 'heated', 'heatedWheel', 'multimedia', 'electricSeats', 'headUp', 'electricTailgate', 'wirelessCharge', 'camera360'],
    confirmedSafety: ['aeb', 'lane', 'camera', 'adaptiveCruise', 'blindspot', 'crossTraffic', 'parkingSensors', 'driverMonitor', 'trafficSigns', 'isofix'],
    comfortEquipment: 'Climatizare automată, scaune încălzite față și spate și sistem audio Bose, conform dealerului.',
    description: 'CX-5 mild hybrid AWD cu echipare Exclusive-Line și transmisie automată.',
    details: 'Această versiune adaugă, între altele, cameră 360° și scaune încălzite spate. Prețul de listă este pentru exemplarul dealerului.',
    caveat: 'Prețul de listă depășește 41.000 €. Oferta redusă și disponibilitatea exemplarului trebuie confirmate.',
    source: 'https://radacini.ro/stoc/detaliu/mazda-cx-5%202026-suv-exclusive-line-benzina%20mild%20hybrid-awd%20e-skyactiv%20g%202%2c5l/7753348', sourceName: 'Rădăcini · CX-5 Exclusive-Line AWD'
  },
  {
    id: 'scross-awd-manual', name: 'Suzuki S-Cross', version: 'Passion 1.4 MHEV manuală ALLGRIP', category: 'mild hybrid',
    engine: '1.4 benzină mild hybrid · 110 CP · AWD', transmission: 'manuală', body: 'SUV',
    price: 27710, consumption: 'consumul: verifică fișa vehiculului', seats: 5, size: 'medie', power: 110,
    confirmedFeatures: ['awd', 'climate', 'heated', 'multimedia'],
    confirmedSafety: ['aeb', 'lane', 'camera', 'adaptiveCruise', 'blindspot', 'crossTraffic', 'parkingSensors', 'driverMonitor', 'trafficSigns', 'isofix'],
    comfortEquipment: 'Climatizare automată pe două zone și scaune față încălzite, conform dealerului.',
    description: 'Crossover mild hybrid cu tracțiune integrală ALLGRIP și cutie manuală.',
    details: 'Motor 1.4 de 110 CP, multimedia cu navigație, cameră spate și pilot automat adaptiv.',
    caveat: 'Prețul este cel de listă al exemplarului, fără reducerea dealerului; verifică disponibilitatea.',
    source: 'https://radacini.ro/stoc/detaliu/suzuki-s-cross%202026-suv-passion-benzina-1.4%20mhev%20mt%20allgrip/1024082', sourceName: 'Rădăcini · S-Cross Passion ALLGRIP'
  },
  {
    id: 'scross-awd-auto', name: 'Suzuki S-Cross', version: 'Special Edition 1.4 MHEV automată ALLGRIP', category: 'mild hybrid',
    engine: '1.4 benzină mild hybrid · 110 CP · AWD', transmission: 'automată', body: 'SUV',
    price: 31340, consumption: 'consumul: verifică fișa vehiculului', seats: 5, size: 'medie', power: 110,
    confirmedFeatures: ['awd', 'climate', 'heated', 'multimedia', 'camera360'],
    confirmedSafety: ['aeb', 'lane', 'camera', 'adaptiveCruise', 'blindspot', 'crossTraffic', 'parkingSensors', 'driverMonitor', 'trafficSigns', 'isofix'],
    comfortEquipment: 'Scaune față încălzite și climatizare automată pe două zone, conform dealerului.',
    description: 'S-Cross mild hybrid cu transmisie automată și tracțiune integrală ALLGRIP.',
    details: 'Exemplarul Special Edition include cameră 360°, multimedia cu navigație și pilot adaptiv.',
    caveat: 'Prețul este cel de listă; verifică stocul și condițiile reducerii cu dealerul.',
    source: 'https://radacini.ro/stoc/detaliu/suzuki-s-cross%202026-suv-special%20edition-benzina-1.4%20mhev%20at%20allgrip/1032118', sourceName: 'Rădăcini · S-Cross automat ALLGRIP'
  },
  {
    id: 'sportage-petrol-awd', name: 'Kia Sportage', version: 'Urban 1.6 T-GDI 7DCT 180 4x4', category: 'benzină',
    engine: '1.6 turbo benzină · 180 CP · 4x4', transmission: 'automată', body: 'SUV',
    price: 36664, consumption: '7,405–7,947 l/100 km · WLTP mixt', seats: 5, size: 'mare', power: 180, bootLitres: 591,
    confirmedFeatures: ['awd', 'multimedia'], confirmedSafety: ['aeb', 'lane', 'camera', 'adaptiveCruise', 'parkingSensors', 'driverMonitor'],
    description: 'SUV pe benzină cu cutie automată și tracțiune integrală.',
    details: 'Echiparea Urban include multimedia și cameră spate. Dealerul listează separat pachetele de climă și iarnă.',
    caveat: 'Nu presupunem că opționalele climatizare automată sau scaune încălzite sunt incluse în preț; confirmă la dealer.',
    source: 'https://stocuri.kia.ro/kia-sportage-pe-1-6-t-gdi-hp-7dct-180-cp-4x4-urban-my27-ID2336', sourceName: 'Kia România · Sportage benzină 4x4'
  },
  {
    id: 'sportage-hev-awd', name: 'Kia Sportage', version: 'Urban 1.6 T-GDI HEV 239 4x4', category: 'full hybrid',
    engine: '1.6 full hybrid · 239 CP · 4x4', transmission: 'automată', body: 'SUV',
    price: 40089, consumption: '6,140–6,617 l/100 km · WLTP mixt', seats: 5, size: 'mare', power: 239, bootLitres: 587, towCapacity: 1510,
    confirmedFeatures: ['awd', 'climate', 'multimedia'], confirmedSafety: ['aeb', 'lane', 'camera', 'adaptiveCruise', 'parkingSensors', 'driverMonitor'],
    comfortEquipment: 'Climatizare automată pe două zone și pilot automat adaptiv, conform ofertei Kia.',
    description: 'SUV full hybrid, automat și 4x4, fără încărcare la priză.',
    details: 'Sistem hibrid de 239 CP, cameră spate și climatizare automată. Portbagajul este indicat la 587 l.',
    caveat: 'Pachetul de iarnă cu scaune încălzite este listat separat; confirmă includerea lui în preț și disponibilitatea.',
    source: 'https://stocuri.kia.ro/kia-sportage-pe-1-6-t-gdi-hev-6at-239-cp-4x4-urban-my27-ID2951', sourceName: 'Kia România · Sportage HEV 4x4'
  },
  {
    id: 'kodiaq-diesel-awd', name: 'Škoda Kodiaq', version: 'Selection 2.0 TDI DSG 4x4', category: 'diesel',
    engine: '2.0 diesel · 193 CP · 4x4', transmission: 'automată', body: 'SUV',
    price: 42449.73, consumption: '6,0 l/100 km · WLTP mixt', energyRate: 6, energyUnit: 'litru motorină', seats: 5, size: 'mare', power: 193,
    confirmedFeatures: ['awd'],
    description: 'SUV diesel cu transmisie DSG și tracțiune integrală.',
    details: 'Motor 2.0 TDI de 193 CP; prețul este cel indicat pentru un vehicul de stoc Selection.',
    caveat: 'Dotările și numărul exact de locuri nu sunt confirmate în catalog; verifică oferta vehiculului la dealer.',
    source: 'https://shop.skoda.ro/search/car/C-2025-0796889-RO', sourceName: 'Škoda România · Kodiaq diesel 4x4'
  },
  {
    id: 'rav4-hev-awd', name: 'Toyota RAV4', version: 'Comfort 2.5 Hybrid AWD', category: 'full hybrid',
    engine: '2.5 full hybrid · 194 CP · AWD', transmission: 'automată', body: 'SUV',
    price: 44985.38, consumption: 'consumul: verifică fișa configurației', seats: 5, size: 'mare', power: 194,
    confirmedFeatures: ['awd'],
    description: 'SUV full hybrid cu transmisie automată și tracțiune integrală.',
    details: 'Sistem hibrid de 194 CP și echipare Comfort, conform listei Toyota pentru generația NG25.',
    caveat: 'Preț recomandat din lista Toyota pentru decembrie 2026; confirmă echiparea și oferta la dealer.',
    source: 'https://valcea.toyota.ro/wp-content/uploads/2026/12/Preturi_Toyota_RAV4-HYBRID_PLUG-IN-HYBRID-NG25_2026_V.12.pdf', sourceName: 'Toyota Vâlcea · listă RAV4 decembrie 2026'
  },
  {
    id: 'forester-awd', name: 'Subaru Forester', version: 'Free 2.0 e-Boxer AWD', category: 'mild hybrid',
    engine: '2.0 benzină e-Boxer mild hybrid · 136 CP · AWD', transmission: 'automată', body: 'SUV',
    price: 41500, consumption: 'consumul: verifică fișa configurației', seats: 5, size: 'mare', power: 136,
    confirmedFeatures: ['awd'],
    description: 'SUV mild hybrid cu motor boxer, cutie Lineartronic și tracțiune integrală.',
    details: 'Motor termic de 136 CP asistat electric; prețul este cel de listă pentru Free.',
    caveat: 'Dotările echipării Free trebuie confirmate. Prețul promoțional este afișat separat de Subaru, dar fără termen explicit; confirmă condițiile la dealer.',
    source: 'https://subarumotors.ro/modele/forester/preturi-specificatii-forester/', sourceName: 'Subaru Motors · preț și specificații Forester'
  },
  {
    id: 'mazdacx60-phev-awd', name: 'Mazda CX-60', version: 'Homura 2.5 PHEV AWD', category: 'plug-in hybrid',
    engine: '2.5 plug-in hybrid · 327 CP · AWD', transmission: 'automată', body: 'SUV',
    price: 62790, consumption: 'autonomia electrică: verifică fișa vehiculului', seats: 5, size: 'mare', power: 327,
    confirmedFeatures: ['awd', 'climate', 'heated', 'heatedWheel', 'ventilated', 'multimedia', 'electricSeats', 'headUp', 'electricTailgate'],
    confirmedSafety: ['aeb', 'lane', 'camera', 'adaptiveCruise', 'blindspot', 'crossTraffic', 'parkingSensors', 'driverMonitor', 'trafficSigns'],
    comfortEquipment: 'Scaune față încălzite și ventilate și climatizare automată pe două zone.',
    description: 'SUV plug-in hybrid cu transmisie automată, 327 CP și tracțiune integrală.',
    details: 'Echiparea Homura a exemplarului include scaune electrice, hayon electric și pilot adaptiv.',
    caveat: 'Prețul este cel de listă al exemplarului. Reducerea și disponibilitatea trebuie confirmate; bateria se încarcă la priză.',
    source: 'https://radacini.ro/stoc/detaliu/mazda-cx-60%20ipm-3-suv-homura%20blop-benzina%20plug-in%20hybrid-2.5l%20e-skyactiv%20phev%20327ps%208at%20awd/7779286', sourceName: 'Rădăcini · CX-60 plug-in AWD'
  },
  {
    id: 'logan-ecog-essential', name: 'Dacia Logan', version: 'essential ECO-G 120', category: 'GPL',
    engine: '1.2 turbo benzină + GPL · 120 CP pe GPL', transmission: 'manuală', body: 'sedan',
    price: 15050, promo: { price: 14560, until: '2026-12-31' }, consumption: '6,6 l/100 km GPL sau 5,3 l/100 km benzină · WLTP mixt', seats: 5, size: 'mică', power: 120,
    confirmedSafety: ['aeb', 'lane', 'parkingSensors', 'driverMonitor', 'isofix'], missingFeatures: ['awd', 'climate'],
    description: 'Sedan accesibil, cu GPL din fabrică și cutie manuală în șase trepte.',
    details: 'Aer condiționat manual și senzori spate; sistemul Media Control utilizează telefonul, nu un ecran multimedia dedicat.',
    caveat: 'Reducerea comercială este valabilă până la 31.12.2026, în limita stocului. Prețul de 13.900 € promovat separat necesită Dacia Credit și nu este folosit aici.',
    source: 'https://www.dacia.ro/gama-dacia/logan-berlina/date-tehnice.html', sourceName: 'Dacia România · Logan ECO-G',
    extraSource: 'https://vanzari.dacia.ro/exploreaza-gama/logan/essential.html', extraSourceName: 'Dacia · preț de listă Logan Essential'
  },
  {
    id: 'logan-journey-tce', name: 'Dacia Logan', version: 'journey TCe 100', category: 'benzină',
    engine: '1.0 turbo benzină · 100 CP', transmission: 'manuală', body: 'sedan',
    price: 16350, referenceUntil: '2026-12-31', consumption: '5,1–5,2 l/100 km · WLTP mixt, orientativ', seats: 5, size: 'mică', power: 100,
    confirmedFeatures: ['climate', 'multimedia'], missingFeatures: ['awd'],
    comfortEquipment: 'Aer condiționat automat și ecran central de 10 inch.',
    description: 'Logan Journey pe benzină, cu cutie manuală și climatizare automată.',
    details: 'Echiparea Journey include ecran central și card mâini libere.',
    caveat: 'Prețul include reducerea comercială până la 31.12.2026; confirmă echiparea și oferta. Scaunele încălzite nu sunt confirmate la acest preț.',
    source: 'https://www.dacia.ro/gama-dacia/logan-berlina/versiuni-si-preturi.html?gradeCode=ENS_MDL2PSP1', sourceName: 'Dacia România · Logan Journey',
    extraSource: 'https://www.dacia.ro/gama-dacia/logan-berlina/configurator.html', extraSourceName: 'Dacia România · consum TCe'
  },
  {
    id: 'logan-journey-ecog', name: 'Dacia Logan', version: 'journey ECO-G 120 manuală', category: 'GPL',
    engine: '1.2 turbo benzină + GPL · 120 CP pe GPL', transmission: 'manuală', body: 'sedan',
    price: 16350, referenceUntil: '2026-12-31', consumption: '6,6 l/100 km GPL sau 5,3 l/100 km benzină · WLTP mixt', seats: 5, size: 'mică', power: 120,
    confirmedFeatures: ['climate', 'multimedia'], missingFeatures: ['awd'],
    comfortEquipment: 'Aer condiționat automat și ecran central de 10 inch.',
    description: 'Sedan GPL cu cutie manuală și echipare Journey.',
    details: 'Alimentare cu benzină și GPL; cutie manuală în șase trepte.',
    caveat: 'Prețul include reducerea comercială până la 31.12.2026; confirmă echiparea. Pachetul de iarnă nu este inclus în acest preț de bază.',
    source: 'https://www.dacia.ro/gama-dacia/logan-berlina/versiuni-si-preturi.html?gradeCode=ENS_MDL2PSP1', sourceName: 'Dacia România · Logan Journey',
    extraSource: 'https://vanzari.dacia.ro/autoturisme-logan-journey-uu1djf00176390470.html', extraSourceName: 'Dacia · date tehnice ECO-G manual'
  },
  {
    id: 'logan-journey-ecog-auto', name: 'Dacia Logan', version: 'journey ECO-G 120 automată', category: 'GPL',
    engine: '1.2 turbo benzină + GPL · 120 CP pe GPL', transmission: 'automată', body: 'sedan',
    price: 17950, referenceUntil: '2026-12-31', consumption: '6,7 l/100 km GPL sau 5,4 l/100 km benzină · WLTP mixt, orientativ', seats: 5, size: 'mică', power: 120,
    confirmedFeatures: ['climate', 'multimedia'], missingFeatures: ['awd'],
    comfortEquipment: 'Aer condiționat automat și ecran central de 10 inch.',
    description: 'Logan GPL cu transmisie automată și echipare Journey.',
    details: 'Benzină și GPL, transmisie automată în șase trepte.',
    caveat: 'Prețul include reducerea comercială până la 31.12.2026. Consumul provine din fișa unui exemplar; confirmă dotările și oferta.',
    source: 'https://www.dacia.ro/gama-dacia/logan-berlina/versiuni-si-preturi.html?gradeCode=ENS_MDL2PSP1', sourceName: 'Dacia România · Logan Journey',
    extraSource: 'https://vanzari.dacia.ro/autoturisme-logan-journey-uu1djf00x76622211.html', extraSourceName: 'Dacia · date tehnice ECO-G auto'
  },
  {
    id: 'logan-journey-ecog-winter', name: 'Dacia Logan', version: 'journey ECO-G 120 manuală · stoc cu pachet Iarnă', category: 'GPL',
    engine: '1.2 turbo benzină + GPL · 120 CP pe GPL', transmission: 'manuală', body: 'sedan',
    price: 17850, consumption: '6,6 l/100 km GPL sau 5,3 l/100 km benzină · WLTP mixt', seats: 5, size: 'mică', power: 120,
    confirmedFeatures: ['climate', 'heated', 'heatedWheel', 'multimedia'], confirmedSafety: ['aeb', 'lane', 'camera', 'blindspot', 'parkingSensors', 'driverMonitor', 'isofix'], missingFeatures: ['awd'],
    comfortEquipment: 'Climatizare automată, scaune față și volan încălzite în exemplarul de stoc.',
    description: 'Logan GPL manual cu pachet de iarnă inclus în exemplarul documentat.',
    details: 'Exemplarul include cameră spate și senzori față/spate.',
    caveat: 'Preț de listă pentru un exemplar de stoc; disponibilitatea și prețul actual se confirmă la dealer.',
    source: 'https://vanzari.dacia.ro/exploreaza-gama/logan.html', sourceName: 'Dacia · prețuri stoc Logan',
    extraSource: 'https://vanzari.dacia.ro/autoturisme-logan-journey-uu1djf00176390470.html', extraSourceName: 'Dacia · exemplar Logan manual'
  },
  {
    id: 'logan-journey-ecog-auto-winter', name: 'Dacia Logan', version: 'journey ECO-G 120 automată · stoc cu pachete', category: 'GPL',
    engine: '1.2 turbo benzină + GPL · 120 CP pe GPL', transmission: 'automată', body: 'sedan',
    price: 20350, consumption: '6,7 l/100 km GPL sau 5,4 l/100 km benzină · WLTP mixt', seats: 5, size: 'mică', power: 120,
    confirmedFeatures: ['climate', 'heated', 'heatedWheel', 'multimedia', 'wirelessCharge'], confirmedSafety: ['aeb', 'lane', 'camera', 'blindspot', 'parkingSensors', 'driverMonitor', 'isofix'], missingFeatures: ['awd'],
    comfortEquipment: 'Climatizare automată, scaune față și volan încălzite în exemplarul de stoc.',
    description: 'Logan GPL automat cu pachetele Iarnă, Driving și MediaNav.',
    details: 'Exemplarul de stoc include camere multiview cu imagini separate și navigație.',
    caveat: 'Preț de listă pentru un exemplar de stoc; reducerea și disponibilitatea se confirmă la dealer.',
    source: 'https://vanzari.dacia.ro/exploreaza-gama/logan.html', sourceName: 'Dacia · prețuri stoc Logan',
    extraSource: 'https://vanzari.dacia.ro/autoturisme-logan-journey-uu1djf00x76622211.html', extraSourceName: 'Dacia · exemplar Logan automat'
  },
  {
    id: 'sandero-ecog-clima', name: 'Dacia Sandero', version: 'expression ECO-G 120 · stoc cu pachet Clima', category: 'GPL',
    engine: '1.2 turbo benzină + GPL · 120 CP pe GPL', transmission: 'manuală', body: 'hatchback',
    price: 16900, consumption: '6,8–7,2 l/100 km GPL sau 5,4–5,7 l/100 km benzină · WLTP mixt', seats: 5, size: 'mică', power: 120,
    confirmedFeatures: ['climate', 'heated', 'multimedia'], confirmedSafety: ['aeb', 'lane', 'camera', 'parkingSensors', 'driverMonitor'], missingFeatures: ['awd'],
    comfortEquipment: 'Climatizare automată și scaune față încălzite în exemplarul documentat.',
    description: 'Sandero GPL manual cu pachet Clima și cameră spate.',
    details: 'Pachetul Clima și camera sunt incluse în prețul de listă al exemplarului.',
    caveat: 'Exemplar de stoc: confirmă disponibilitatea și prețul actual; volanul încălzit nu este confirmat.',
    source: 'https://vanzari.dacia.ro/exploreaza-gama/sandero.html', sourceName: 'Dacia · prețuri stoc Sandero',
    extraSource: 'https://vanzari.dacia.ro/autoturisme-sandero-expression-uu1djf00576962981.html', extraSourceName: 'Dacia · exemplar Sandero GPL'
  },
  {
    id: 'sandero-tce-clima', name: 'Dacia Sandero', version: 'expression TCe 100 · stoc cu pachet Clima', category: 'benzină',
    engine: '1.0 turbo benzină · 100 CP', transmission: 'manuală', body: 'hatchback',
    price: 16600, consumption: '5,3–5,4 l/100 km · WLTP mixt', seats: 5, size: 'mică', power: 100,
    confirmedFeatures: ['climate', 'heated', 'multimedia'], confirmedSafety: ['aeb', 'lane', 'camera', 'parkingSensors', 'driverMonitor', 'isofix'], missingFeatures: ['awd'],
    comfortEquipment: 'Climatizare automată și scaune față încălzite în exemplarul documentat.',
    description: 'Sandero pe benzină cu pachet Clima și cameră spate.',
    details: 'Exemplarul include și roată de rezervă.',
    caveat: 'Preț de listă pentru un exemplar de stoc; confirmă disponibilitatea și prețul actual.',
    source: 'https://vanzari.dacia.ro/exploreaza-gama/sandero.html', sourceName: 'Dacia · prețuri stoc Sandero',
    extraSource: 'https://vanzari.dacia.ro/autoturisme-sandero-expression-uu1djf00376962946.html', extraSourceName: 'Dacia · exemplar Sandero benzină'
  },
  {
    id: 'sandero-stepway-ecog', name: 'Dacia Sandero Stepway', version: 'essential ECO-G 120', category: 'GPL',
    engine: '1.2 turbo benzină + GPL · 120 CP pe GPL', transmission: 'manuală', body: 'SUV',
    price: 16100, promo: { price: 15560, until: '2026-12-31' }, consumption: '6,8–7,2 l/100 km GPL sau 5,4–5,7 l/100 km benzină · WLTP mixt', seats: 5, size: 'mică', power: 120,
    confirmedSafety: ['aeb', 'lane', 'driverMonitor'], missingFeatures: ['awd', 'climate'],
    description: 'Crossover compact GPL cu cutie manuală și tracțiune față.',
    details: 'Echiparea Essential include aer condiționat manual și cruise control.',
    caveat: 'Promoția comercială este valabilă până la 31.12.2026; prețul de 14.900 € din campania separată necesită Dacia Credit și nu este folosit.',
    source: 'https://www.dacia.ro/gama-dacia/sandero-stepway-crossover/date-tehnice.html', sourceName: 'Dacia România · Stepway ECO-G',
    extraSource: 'https://www.dacia.ro/promotii/sandero-stepway-essential-eco-g-120.html', extraSourceName: 'Dacia România · condiții ofertă Stepway'
  },
  {
    id: 'suzuki-swift-cool', name: 'Suzuki Swift', version: 'Cool 1.2 mild hybrid 2WD 5MT', category: 'mild hybrid',
    engine: '1.2 benzină mild hybrid · 83 CP', transmission: 'manuală', body: 'hatchback',
    price: 16905, consumption: '4,4 l/100 km · WLTP mixt, orientativ', seats: 5, size: 'mică', power: 83, missingFeatures: ['awd'],
    description: 'Hatchback mild hybrid cu tracțiune față și cutie manuală.',
    details: 'Sistem mild hybrid 12 V fără încărcare la priză; preț de listă publicat de dealer.',
    caveat: 'Prețul de listă este un reper, nu o ofertă live. Verifică disponibilitatea, echiparea și consumul exact la dealer.',
    source: 'https://suzuki.auto-net.ro/wp-content/pdf/liste_preturi/lista_swift.pdf', sourceName: 'Autonet Suzuki · lista Swift 2026',
    extraSource: 'https://cautimasina.ro/stiri/cele-mai-ieftine-masini-noi-romania-2026-top-10', extraSourceName: 'Cauți Mașină · date Swift'
  },
  {
    id: 'citroen-c3-you', name: 'Citroën C3', version: 'YOU! Turbo 100', category: 'benzină',
    engine: '1.2 turbo benzină · 100 CP', transmission: 'manuală', body: 'hatchback',
    price: 17180, consumption: '5,6–5,7 l/100 km · WLTP mixt, orientativ', seats: 5, size: 'mică', power: 100,
    confirmedSafety: ['aeb', 'lane', 'parkingSensors', 'driverMonitor', 'trafficSigns'], missingFeatures: ['climate'],
    description: 'Hatchback pe benzină cu cutie manuală și aer condiționat manual.',
    details: 'Echiparea YOU include senzori spate și stație pentru smartphone, nu un ecran multimedia dedicat.',
    caveat: 'Prețul de listă din noiembrie 2026 este orientativ; confirmă echiparea, consumul și oferta actuală.',
    source: 'https://www.citroen.ro/content/dam/citroen/romania/liste-de-preturi-2023/Citroen_C3_Lista_de_preturi_11_2026.pdf', sourceName: 'Citroën România · lista C3 noiembrie 2026',
    extraSource: 'https://www.citroen.ro/modele/c3.html', extraSourceName: 'Citroën România · echipare C3'
  },
  {
    id: 'citroen-c3-plus-hybrid', name: 'Citroën C3', version: 'PLUS Hybrid 110 automată', category: 'mild hybrid',
    engine: '1.2 benzină hybrid 48 V · 110 CP', transmission: 'automată', body: 'hatchback',
    price: 23070, consumption: '5,0 l/100 km · WLTP mixt, orientativ', seats: 5, size: 'mică', power: 110,
    confirmedFeatures: ['multimedia'], confirmedSafety: ['aeb', 'lane', 'parkingSensors', 'driverMonitor', 'trafficSigns'],
    description: 'C3 hybrid 48 V cu transmisie automată, fără încărcare la priză.',
    details: 'Echiparea PLUS include ecran multimedia; sistemul hibrid poate rula electric în anumite condiții.',
    caveat: 'Preț de listă din noiembrie 2026; confirmă dotările și oferta actuală pentru versiunea aleasă.',
    source: 'https://www.citroen.ro/content/dam/citroen/romania/liste-de-preturi-2023/Citroen_C3_Lista_de_preturi_11_2026.pdf', sourceName: 'Citroën România · lista C3 noiembrie 2026',
    extraSource: 'https://www.citroen.ro/modele/c3.html', extraSourceName: 'Citroën România · C3 hybrid'
  },
  {
    id: 'renault-clio-ecog-auto', name: 'Renault Clio', version: 'evolution ECO-G 120 EDC', category: 'GPL',
    engine: '1.2 turbo benzină + GPL · 120 CP', transmission: 'automată', body: 'hatchback',
    price: 20550, consumption: 'de la 6,5 l/100 km GPL sau 5,4 l/100 km benzină · WLTP mixt', seats: 5, size: 'mică', power: 120,
    confirmedFeatures: ['multimedia'], confirmedSafety: ['aeb', 'lane', 'parkingSensors', 'driverMonitor', 'trafficSigns'],
    description: 'Clio GPL cu transmisie automată cu dublu ambreiaj.',
    details: 'Echiparea evolution include ecran multimedia și senzori spate.',
    caveat: 'Scaunele încălzite și camera spate sunt opționale. Confirmă prețul și echiparea la dealer.',
    source: 'https://www.renault.ro/vehicule-hibride/noul-clio/versiuni-preturi.html?gradeCode=ENS_MDL2P1', sourceName: 'Renault România · Clio evolution',
    extraSource: 'https://media.renault.ro/news/clio-isi-extinde-gama-cu-noua-motorizare-eco-g-120-gpl-edc-bi-combustibil-gpl-benzina', extraSourceName: 'Renault · date ECO-G EDC'
  },
  {
    id: 'logan', name: 'Dacia Logan', version: 'essential TCe 100', category: 'benzină', engine: '1.0 turbo benzină · 100 CP', transmission: 'manuală', body: 'sedan',
    price: 15050, consumption: '5,1 l/100 km · WLTP mixt', energyRate: 5.1, energyUnit: 'litru benzină', seats: 5, size: 'mică', power: 100,
    confirmedSafety: ['aeb', 'lane', 'parkingSensors'], missingFeatures: ['awd', 'climate'],
    description: 'Sedan pe benzină, cu cutie manuală și tracțiune față.',
    details: 'Echiparea essential TCe 100 include frânare automată de urgență și senzori de parcare spate, conform configuratorului.',
    caveat: 'Prețul de listă este un reper; confirmă prețul actual și dotările la dealer.',
    source: 'https://www.dacia.ro/gama-dacia/logan-berlina/configurator.html', sourceName: 'Dacia România · configurator Logan'
  },
  {
    id: 'sandero', name: 'Dacia Sandero', version: 'expression TCe 100', category: 'benzină', engine: '1.0 turbo benzină · 100 CP', transmission: 'manuală', body: 'hatchback',
    price: 15850, promo: { price: 15550, until: '2026-12-31' }, consumption: '5,3–5,4 l/100 km · WLTP mixt', seats: 5, size: 'mică', power: 100,
    confirmedSafety: ['lane', 'parkingSensors', 'driverMonitor'], missingFeatures: ['climate', 'awd'],
    description: 'Hatchback pe benzină cu cutie manuală și tracțiune față.',
    details: 'Echiparea expression include senzori de parcare spate și aer condiționat cu reglare manuală, conform configuratorului.',
    caveat: 'Prețul include reducere comercială valabilă până la 31.12.2026; nu confunda aerul condiționat manual cu climatizarea automată.',
    source: 'https://www.dacia.ro/gama-dacia/sandero-citadin/configurator.html', sourceName: 'Dacia România · configurator Sandero'
  },
  {
    id: 'bigster', name: 'Dacia Bigster', version: 'essential mild hybrid-G 140', category: 'GPL', fuelTypes: ['GPL', 'mild hybrid'], engine: '1.2 mild hybrid benzină + GPL · 140 CP', transmission: 'manuală', body: 'SUV',
    price: 22990, referenceUntil: '2026-12-31', consumption: 'consumul: verifică fișa configurației', seats: 5, size: 'mare', power: 140, missingFeatures: ['awd'],
    description: 'SUV de familie cu sistem mild hybrid și alimentare benzină/GPL.',
    details: 'Motor 1.2 mild hybrid-G 140, cutie manuală și tracțiune față. Apare la filtrele GPL și mild hybrid.',
    caveat: 'Prețul include reducere comercială valabilă până la 31.12.2026. Confirmă disponibilitatea și dotările.',
    source: 'https://www.dacia.ro/gama-dacia.html?gradeCode=ENS_MDL3P1', sourceName: 'Dacia România · gama Bigster',
    extraSource: 'https://www.dacia.fr/gamme-electrique-et-hybride/bigster-suv/comparateur-specifications.html', extraSourceName: 'Dacia · date tehnice'
  },
  {
    id: 'jogger', name: 'Dacia Jogger', version: 'essential ECO-G 120 · 5 locuri', category: 'GPL', engine: '1.2 turbo benzină + GPL · 120 CP', transmission: 'manuală', body: 'break',
    price: 19000, referenceUntil: '2026-12-31', consumption: '7,3–7,4 l/100 km GPL · WLTP mixt', seats: 5, size: 'mare', power: 120, missingFeatures: ['awd'],
    description: 'Vehicul de familie cu alimentare GPL și benzină, în configurație cu cinci locuri.',
    details: 'ECO-G 120 cu transmisie manuală în șase trepte și tracțiune față; există alte variante, inclusiv cu șapte locuri.',
    caveat: 'Prețul include reducere comercială valabilă până la 31.12.2026 și se referă la varianta cu cinci locuri.',
    source: 'https://www.dacia.ro/gama-dacia/jogger/configurator.html', sourceName: 'Dacia România · configurator Jogger',
    extraSource: 'https://www.dacia.ro/gama-dacia/jogger/date-tehnice.html?gradeCode=ENS_MDL3P4X41', extraSourceName: 'Dacia România · date tehnice'
  },
  {
    id: 'yariscross', name: 'Toyota Yaris Cross', version: 'Active 1.5 Hybrid 116 FWD', category: 'full hybrid', engine: '1.5 full hybrid · 116 CP', transmission: 'automată', body: 'SUV',
    price: 25123.23, promo: { price: 23615.84, until: '2026-12-31' }, consumption: 'consumul: verifică fișa configurației', seats: 5, size: 'mică', power: 116, missingFeatures: ['awd'],
    description: 'Crossover full hybrid, fără încărcare la priză, cu tracțiune față.',
    details: 'Sistem hibrid de 116 CP și transmisie automată. Oferta Toyota pentru Active indică prețul de listă și un avantaj comercial.',
    caveat: 'Prețul promoțional presupune condițiile Toyota și comandă până la 31.12.2026. Versiunea catalogată nu este AWD.',
    source: 'https://www.toyota.ro/oferte/yaris-cross-hybrid', sourceName: 'Toyota România · oferta Yaris Cross'
  },
  {
    id: 'rav4', name: 'Toyota RAV4', version: 'Comfort 2.5 Hybrid FWD', category: 'full hybrid', engine: '2.5 full hybrid · tracțiune față', transmission: 'automată', body: 'SUV',
    price: 43089.31, consumption: 'consumul: verifică fișa configurației actuale', seats: 5, size: 'mare', power: 185, missingFeatures: ['awd'],
    description: 'SUV full hybrid pe benzină, fără încărcare la priză.',
    details: 'Echiparea Comfort cu sistem 2.5 Hybrid și tracțiune față; în gamă există și variante AWD.',
    caveat: 'Prețul de listă provine dintr-o listă valabilă în noiembrie 2026; cere prețul și dotările actuale.',
    source: 'https://valcea.toyota.ro/wp-content/uploads/2026/11/Preturi_Toyota_RAV4-HYBRID_PLUG-IN-HYBRID-RC26_2026_V.11.pdf', sourceName: 'Toyota Vâlcea · listă RAV4'
  },
  {
    id: 'toyotachr', name: 'Toyota C-HR', version: 'Active 1.8 Hybrid FWD', category: 'full hybrid', engine: '1.8 full hybrid · 140 CP', transmission: 'automată', body: 'SUV',
    price: 32993.07, consumption: 'consumul: verifică fișa configurației', seats: 5, size: 'medie', power: 140, missingFeatures: ['awd'],
    description: 'Crossover full hybrid cu transmisie automată, fără încărcare la priză.',
    details: 'Echiparea Active, sistem hibrid de 140 CP și tracțiune față; prețul este cel de listă.',
    caveat: 'Verifică oferta, dotările și disponibilitatea; lista tehnică citată a fost valabilă în octombrie 2026.',
    source: 'https://www.toyota.ro/new-cars/c-hr', sourceName: 'Toyota România · C-HR',
    extraSource: 'https://www.toyota.ro/content/dam/toyota/ro/nmsc/brosuri-liste-pret/liste-de-pret/Preturi_Toyota_C-HR.pdf', extraSourceName: 'Toyota România · listă de prețuri'
  },
  {
    id: 'tucson', name: 'Hyundai Tucson', version: 'Style 1.6 150 CP 7DCT 2WD', category: 'benzină', engine: '1.6 benzină · 150 CP', transmission: 'automată', body: 'SUV',
    price: 27140, referenceUntil: '2026-11-30', consumption: 'consumul: verifică fișa actuală', seats: 5, size: 'mare', power: 150, confirmedFeatures: ['multimedia'], missingFeatures: ['awd'],
    description: 'SUV pe benzină cu transmisie automată și tracțiune față.',
    details: 'Echiparea Style indică sistem de navigație, pornire fără cheie și jante de aliaj.',
    caveat: 'Pagina Hyundai indică o ofertă valabilă până la 30.11.2026. Prețul și disponibilitatea actuale trebuie confirmate.',
    source: 'https://www.hyundai-motor.ro/model/tucson/preturi', sourceName: 'Hyundai România · prețuri Tucson'
  },
  {
    id: 'fordpuma', name: 'Ford Puma', version: 'Titanium 1.0 EcoBoost mHEV 125 automată', category: 'mild hybrid', engine: '1.0 mild hybrid benzină · 125 CP', transmission: 'automată', body: 'SUV',
    price: 29851, consumption: 'consumul: verifică fișa vehiculului', seats: 5, size: 'mică', power: 125, missingFeatures: ['awd'],
    description: 'Crossover mild hybrid produs în România, cu cutie automată și tracțiune față.',
    details: 'Exemplar Titanium MY27 cu motor de 125 CP. Prețul este aferent vehiculului de stoc al dealerului.',
    caveat: 'Verifică disponibilitatea și echiparea acestui exemplar; prețurile altor configurații diferă.',
    source: 'https://www.tiriacauto.ro/auto-noi/ford/puma-1/ford-puma-my27-titanium-10l-ecoboost-hybrid-mhev-125-cp-automata-fwd-hatchback-53522', sourceName: 'Țiriac Auto · Ford Puma în stoc'
  },
  {
    id: 'kodiaq', name: 'Škoda Kodiaq', version: 'Selection 2.0 TDI DSG', category: 'diesel', engine: '2.0 diesel · 150 CP', transmission: 'automată', body: 'SUV',
    price: 40085.18, consumption: '5,4 l/100 km · WLTP mixt', energyRate: 5.4, energyUnit: 'litru motorină', seats: 5, size: 'mare', power: 150, missingFeatures: ['awd'],
    description: 'SUV diesel automat, cu tracțiune față, conform ofertei de stoc.',
    details: 'Motor 2.0 TDI de 150 CP și cutie DSG. Datele corespund unui exemplar Selection de la dealer.',
    caveat: 'Numărul exact de locuri, dotările și oferta exemplarului trebuie confirmate; această configurație este 4x2.',
    source: 'https://shop.skoda.ro/search/car/C-2026-0808954-RO', sourceName: 'Škoda România · Kodiaq în stoc'
  },
  {
    id: 'bydsealu', name: 'BYD Seal U', version: 'DM-i Boost 1.5 plug-in hybrid', category: 'plug-in hybrid', engine: '1.5 plug-in hybrid · 218 CP', transmission: 'automată', body: 'SUV',
    price: 38600, promo: { price: 34600, until: '2026-12-31' }, consumption: 'autonomie electrică: verifică fișa versiunii', seats: 5, size: 'mare', power: 218, missingFeatures: ['awd'],
    description: 'SUV plug-in hybrid cu baterie reîncărcabilă și tracțiune față.',
    details: 'Echipare Boost și sistem hibrid de 218 CP. Prețul de listă rezultă din prețul promoțional și bonusul BYD.',
    caveat: 'Bonusul este condiționat de comandă în decembrie 2026. Încărcarea regulată este importantă pentru utilizarea electrică.',
    source: 'https://www.byd.com/ro/promotii/seal-u-dm-i', sourceName: 'BYD România · oferta Seal U DM-i',
    extraSource: 'https://badsi.ro/en/stoc/byd-seal-u-dm-i-2026-boost-1-5l-ID256', extraSourceName: 'Badsi · fișă Boost'
  },
  {
    id: 'golf', name: 'Volkswagen Golf', version: 'Prime 1.5 eTSI DSG 115', category: 'mild hybrid', engine: '1.5 benzină mild hybrid · 115 CP', transmission: 'automată', body: 'hatchback',
    price: 25628.42, consumption: '5,1 l/100 km · WLTP mixt', energyRate: 5.1, energyUnit: 'litru benzină', seats: 5, size: 'medie', power: 115, missingFeatures: ['awd'],
    description: 'Hatchback mild hybrid cu transmisie automată DSG și tracțiune față.',
    details: 'Echipare Prime și motor 1.5 eTSI de 115 CP, conform ofertei Volkswagen pentru vehiculul de stoc.',
    caveat: 'Prețul și disponibilitatea sunt pentru un exemplar anume și pot fi modificate.',
    source: 'https://shop.volkswagen.ro/search/car/V-2026-0508114-RO', sourceName: 'Volkswagen România · Golf în stoc'
  },
  {
    id: 'sportage', name: 'Kia Sportage', version: 'GT Line 1.6 T-GDI 7DCT 4x2', category: 'benzină', engine: '1.6 turbo benzină · 150 CP', transmission: 'automată', body: 'SUV',
    price: 42091, consumption: '6,84–7,41 l/100 km · WLTP mixt', seats: 5, size: 'mare', power: 150, bootLitres: 591, towCapacity: 1650,
    confirmedFeatures: ['climate', 'heated', 'heatedWheel', 'multimedia', 'wirelessCharge'], missingFeatures: ['awd'],
    confirmedSafety: ['aeb', 'lane', 'camera', 'adaptiveCruise', 'blindspot', 'parkingSensors'],
    comfortEquipment: 'Climatizare automată și scaune față încălzite, conform ofertei acestui exemplar.',
    description: 'SUV pe benzină, cu transmisie automată și dotări incluse în oferta de stoc.',
    details: 'Echipare GT Line cu tracțiune față. Pagina listează separat pachete opționale de parcare și scaune ventilate.',
    caveat: 'Confirmă cu dealerul prețul, disponibilitatea și dacă pachetele opționale sunt incluse.',
    source: 'https://stocuri.kia.ro/kia-sportage-pe-1-6-t-gdi-7dct-150-cp-4x2-gt-line-ID1578', sourceName: 'Kia România · Sportage în stoc'
  },
  {
    id: 'fordkuga', name: 'Ford Kuga', version: 'Active X 2.5 FHEV 183 AWD', category: 'full hybrid', engine: '2.5 full hybrid · 183 CP · tracțiune integrală', transmission: 'automată', body: 'SUV',
    price: 43500, consumption: 'consumul: verifică fișa vehiculului', seats: 5, size: 'mare', power: 183, confirmedFeatures: ['awd'],
    description: 'SUV full hybrid cu transmisie automată și tracțiune integrală.',
    details: 'Exemplar Active X FHEV cu 183 CP, fără necesitatea încărcării la priză.',
    caveat: 'Prețul este pentru un vehicul de stoc; confirmă echiparea și disponibilitatea. Este peste 41.000 €.',
    source: 'https://www.tiriacauto.ro/auto-noi/ford/kuga/ford-kuga-my271-active-x-25l-duratec-fhev-183-cp-automata-awd-suv-1-53620', sourceName: 'Țiriac Auto · Ford Kuga în stoc'
  },
  {
    id: 'mgzs', name: 'MG ZS', version: 'Excite 1.5 Hybrid+ 197', category: 'full hybrid', engine: '1.5 full hybrid · 197 CP', transmission: 'automată', body: 'SUV',
    price: 23256, consumption: '5,1 l/100 km · consum mixt indicat în ofertă', seats: 5, size: 'medie', power: 197, warrantyYears: 7,
    confirmedFeatures: ['climate', 'multimedia'], missingFeatures: ['awd'],
    confirmedSafety: ['aeb', 'lane', 'camera', 'blindspot', 'crossTraffic', 'adaptiveCruise', 'isofix'],
    description: 'SUV full hybrid cu transmisie automată și tracțiune față, fără încărcare la priză.',
    details: 'Echiparea Excite din ofertă include climatizare automată, cameră spate și asistență adaptivă pentru viteză.',
    caveat: 'Garanția de bază este de 7 ani sau 150.000 km; verifică condițiile și disponibilitatea exemplarului.',
    source: 'https://stocuri.mgmotor.ro/mg-zs-hev-5-usi-excite-1-5l-gsl-hev-197-cp-at-ID8722', sourceName: 'MG România · MG ZS în stoc'
  },
  {
    id: 'tiguan', name: 'Volkswagen Tiguan', version: 'Prime 1.5 eTSI DSG 150', category: 'mild hybrid', engine: '1.5 benzină mild hybrid · 150 CP', transmission: 'automată', body: 'SUV',
    price: 33929.91, consumption: '6,0 l/100 km · WLTP mixt', energyRate: 6, energyUnit: 'litru benzină', seats: 5, size: 'mare', power: 150, missingFeatures: ['awd'],
    description: 'SUV mild hybrid cu cutie DSG și tracțiune față.',
    details: 'Echipare Prime și motor 1.5 eTSI de 150 CP, conform exemplarului de stoc.',
    caveat: 'Acest exemplar este 4x2; prețul și disponibilitatea trebuie confirmate.',
    source: 'https://shop.volkswagen.ro/search/car/V-2026-0512981-RO', sourceName: 'Volkswagen România · Tiguan în stoc'
  },
  {
    id: 'tiggo4', name: 'Chery Tiggo 4', version: 'Unique 1.5 GDI DHT HEV', category: 'full hybrid', engine: '1.5 full hybrid · 163 CP', transmission: 'automată', body: 'SUV',
    price: 23990, consumption: 'consumul: verifică fișa configurației', seats: 5, size: 'medie', power: 163,
    missingFeatures: ['awd'],
    description: 'SUV full hybrid de 163 CP cu transmisie automată și tracțiune față.',
    details: 'Lista de prețuri indică echiparea Unique cu motor 1.5 GDI; verifică dotările pentru vehiculul concret.',
    caveat: 'Prețul de listă din noiembrie 2026 și dotările trebuie confirmate pentru exemplarul comandat.',
    source: 'https://cheryromania.ro/wp-content/uploads/2026/11/TIGGO_4_HEV_NOV_2026.pdf', sourceName: 'Chery România · lista Tiggo 4 HEV'
  },
  {
    id: 'vitara', name: 'Suzuki Vitara', version: 'Passion 1.4 MHEV manuală ALLGRIP', category: 'mild hybrid', engine: '1.4 mild hybrid benzină · 110 CP · AWD', transmission: 'manuală', body: 'SUV',
    price: 25227, consumption: 'consumul: verifică fișa vehiculului', seats: 5, size: 'mică', power: 110,
    confirmedFeatures: ['awd', 'climate', 'heated', 'multimedia'],
    confirmedSafety: ['aeb', 'lane', 'camera', 'adaptiveCruise', 'blindspot', 'crossTraffic', 'parkingSensors', 'driverMonitor', 'trafficSigns', 'isofix'],
    comfortEquipment: 'Climatizare automată și scaune față încălzite, conform dealerului.',
    description: 'SUV mild hybrid cu tracțiune integrală ALLGRIP și cutie manuală.',
    details: 'Echiparea Passion include cameră marșarier și pilot automat adaptiv; prețul este cel de listă al exemplarului.',
    caveat: 'Reducerea dealerului nu este inclusă; confirmă prețul, disponibilitatea și condițiile.',
    source: 'https://radacini.ro/stoc/detaliu/suzuki-vitara%202026-suv-passion-benzina-1.4%20mhev%20mt%20allgrip/1031197', sourceName: 'Rădăcini · Vitara ALLGRIP în stoc'
  },
  {
    id: 'scross', name: 'Suzuki S-Cross (SX4)', version: 'Passion 1.4 MHEV manuală', category: 'mild hybrid', engine: '1.4 mild hybrid benzină · 110 CP', transmission: 'manuală', body: 'SUV',
    price: 25465, consumption: 'consumul: verifică fișa vehiculului', seats: 5, size: 'medie', power: 110,
    confirmedFeatures: ['climate', 'heated', 'multimedia'], confirmedSafety: ['aeb', 'lane', 'camera', 'adaptiveCruise', 'blindspot', 'crossTraffic', 'parkingSensors', 'driverMonitor', 'trafficSigns', 'isofix'],
    comfortEquipment: 'Climatizare automată pe două zone și scaune față încălzite, conform dealerului.',
    description: 'Crossover mild hybrid cu motor 1.4 și transmisie manuală.',
    details: 'Echiparea Passion oferită de dealer include cameră marșarier, climatizare automată și scaune încălzite.',
    caveat: 'Prețul afișat este cel de listă al vehiculului. Verifică tracțiunea, disponibilitatea și condițiile reducerii la dealer.',
    source: 'https://radacini.ro/stoc/detaliu/suzuki-s-cross%202026-suv-passion-benzina-1.4%20mhev%20mt/1024095', sourceName: 'Rădăcini · S-Cross în stoc'
  },
  {
    id: 'scala', name: 'Škoda Scala', version: 'Selection Plus 1.0 TSI DSG', category: 'benzină', engine: '1.0 turbo benzină · 115 CP', transmission: 'automată', body: 'hatchback',
    price: 17990, consumption: '5,3 l/100 km · WLTP mixt', energyRate: 5.3, energyUnit: 'litru benzină', seats: 5, size: 'medie', power: 115, missingFeatures: ['awd'],
    description: 'Hatchback pe benzină cu transmisie automată DSG.',
    details: 'Echipare Selection Plus, motor de 115 CP și tracțiune față; prețul provine dintr-o ofertă de stoc.',
    caveat: 'Cere confirmarea prețului și disponibilității exemplarului; alte configurații pot costa diferit.',
    source: 'https://shop.skoda.ro/search/car/C-2026-0809147-RO', sourceName: 'Škoda România · Scala în stoc'
  },
  {
    id: 'taigo', name: 'Volkswagen Taigo', version: 'Prime 1.0 TSI DSG', category: 'benzină', engine: '1.0 turbo benzină · 115 CP', transmission: 'automată', body: 'SUV',
    price: 22692.42, consumption: '5,6 l/100 km · WLTP mixt', energyRate: 5.6, energyUnit: 'litru benzină', seats: 5, size: 'mică', power: 115, missingFeatures: ['awd'],
    description: 'Crossover pe benzină cu transmisie automată și tracțiune față.',
    details: 'Echipare Prime, motor 1.0 TSI de 115 CP și cutie DSG cu șapte trepte.',
    caveat: 'Prețul este o referință pentru un vehicul de stoc, nu o ofertă garantată.',
    source: 'https://shop.volkswagen.ro/search/car/V-2026-0515476-RO', sourceName: 'Volkswagen România · Taigo în stoc'
  },
  {
    id: 'mitsubishiasx', name: 'Mitsubishi ASX', version: 'Intense Cold 1.3 DI-T MHEV 7DCT', category: 'mild hybrid', engine: '1.3 turbo benzină mild hybrid · 158 CP', transmission: 'automată', body: 'SUV',
    price: 29284, promo: { price: 24926, until: '2026-12-31' }, consumption: 'consumul: verifică fișa configurației', seats: 5, size: 'medie', power: 158,
    confirmedFeatures: ['multimedia'], confirmedSafety: ['aeb', 'lane', 'camera'],
    description: 'Crossover mild hybrid cu transmisie automată și motor de 158 CP.',
    details: 'Echipare Intense Cold, cutie 7DCT și conectivitate multimedia. Prețul promoțional este cel de showroom, fără tichet Rabla.',
    caveat: 'Oferta de showroom este valabilă până la 31.12.2026 în limita stocului; confirmă configurația.',
    source: 'https://www.mitsubishi-motors.ro/masini/noul-asx/asx_oferta', sourceName: 'Mitsubishi România · oferta ASX',
    extraSource: 'https://www.autocritica.ro/showroom/mitsubishi/asx/1-3-di-t-mhev-116kw-intense-sc-7dct/', extraSourceName: 'Autocritica · fișă tehnică'
  },
  {
    id: 'subarucrosstrek', name: 'Subaru Crosstrek', version: 'Style 2.0 e-Boxer AWD', category: 'mild hybrid', engine: '2.0 e-Boxer mild hybrid · 136 CP · AWD', transmission: 'automată', body: 'SUV',
    price: 37800, consumption: 'consumul: verifică fișa configurației', seats: 5, size: 'medie', power: 136,
    confirmedFeatures: ['awd', 'climate', 'heated', 'multimedia'],
    confirmedSafety: ['camera'],
    comfortEquipment: 'Scaune față încălzite și climatizare automată pe două zone, conform broșurii Style.',
    description: 'Crossover mild hybrid cu motor boxer, cutie Lineartronic și tracțiune integrală.',
    details: 'Motor 2.0 de 136 CP, transmisie CVT și tracțiune integrală. Prețul afișat este cel de listă pentru Style.',
    caveat: 'Prețul și echiparea trebuie confirmate la dealer. Nu este sedan.',
    source: 'https://subarumotors.ro/modele/crosstrek/preturi-si-specificatii-subaru-crosstrek/', sourceName: 'Subaru Motors · preț și specificații',
    extraSource: 'https://subarumotors.ro/wp-content/uploads/2026/02/Subaru-CROSSTREK-FISA-PRODUS-03042024-dec.pdf', extraSourceName: 'Subaru Motors · fișă de produs'
  },
  {
    id: 'clio', name: 'Renault Clio', version: 'evolution TCe 115', category: 'benzină', engine: '1.2 turbo · 115 CP', transmission: 'manuală', body: 'hatchback',
    price: 17900, consumption: '5,0 l/100 km · WLTP mixt', energyRate: 5, energyUnit: 'litru benzină', seats: 5, size: 'mică', power: 115,
    description: 'Un hatchback compact pe benzină, potrivit de explorat dacă vrei o mașină ușor de folosit zi de zi.',
    details: 'Motor turbo de 1.199 cm³, cutie manuală și tracțiune față. Verifică dotările exacte ale echipării și disponibilitatea la dealer.',
    caveat: 'Nu este o motorizare aspirată. Consumul real poate fi diferit de cel WLTP.',
    source: 'https://www.renault.ro/vehicule-hibride/noul-clio/configurator.html', sourceName: 'Configurator Renault România'
  },
  {
    id: 'duster', name: 'Dacia Duster', version: 'essential ECO-G 120', category: 'GPL', engine: '1.2 turbo benzină + GPL · 120 CP', transmission: 'manuală', body: 'SUV',
    price: 19500, consumption: '7,5 l/100 km GPL sau 6,0 l/100 km benzină · WLTP mixt', energyRate: 7.5, energyUnit: 'litru GPL', seats: 5, size: 'medie', power: 120, missingFeatures: ['awd', 'climate'],
    description: 'SUV compact cu alimentare pe benzină și GPL, pentru cei care vor o caroserie mai înaltă.',
    details: 'Motor de 1.199 cm³, cutie manuală cu 6 trepte și tracțiune față. Echiparea essential este cea de bază; verifică dotările la dealer.',
    caveat: 'Această configurație este 4×2, nu 4×4. Costul GPL depinde de prețul de la pompă și de utilizare.',
    source: 'https://www.dacia.ro/gama-de-modele-hibride-si-electrice/duster-suv/configurator-duster.html', sourceName: 'Configurator Dacia România'
  },
  {
    id: 'yaris', name: 'Toyota Yaris', version: 'Eco 1.5 Hybrid', category: 'full hybrid', engine: '1.5 full hybrid · 116 CP', transmission: 'automată', body: 'hatchback',
    price: 22334.18, consumption: '3,8 l/100 km · WLTP mixt indicat pentru Eco', energyRate: 3.8, energyUnit: 'litru benzină', seats: 5, size: 'mică', power: 116,
    description: 'Un hibrid compact cu transmisie automată, interesant pentru mersul preponderent urban.',
    details: 'Sistem full hybrid fără încărcare la priză, cutie e-CVT și tracțiune față. Verifică dotările echipării Eco în oferta actuală.',
    caveat: 'Prețul de referință este prețul afișat înaintea reducerii; oferta și condițiile de garanție trebuie confirmate.',
    source: 'https://www.toyota.ro/new-cars/yaris', sourceName: 'Toyota România · Yaris'
  },
  {
    id: 'spring', name: 'Dacia Spring', version: 'essential electric 70', category: 'electrică', engine: 'electric · 70 CP · baterie 24,3 kWh', transmission: 'automată', body: 'hatchback',
    price: 16900, consumption: 'până la 225 km autonomie WLTP mixtă, în funcție de versiune', rangeWltp: 225, seats: 4, size: 'mică', power: 70,
    description: 'O electrică mică, cu patru locuri, de luat în calcul mai ales pentru deplasări de zi cu zi.',
    details: 'Motor electric de 52 kW și baterie LFP de 24,3 kWh. Prețul provine din comunicatul de lansare; verifică oferta și echiparea curentă.',
    caveat: 'Autonomia reală poate scădea considerabil la viteze de autostradă și pe frig. Este necesară planificarea încărcării pe drumuri lungi.',
    safetyHistory: 'Euro NCAP a acordat o stea unui Spring testat în 2021. Testul este istoric și nu confirmă automat rezultatul acestei configurații din 2026.',
    safetySource: 'https://news.euroncap.com/safercars/dacia-spring---euro-ncap-2021-results---1-star/s/960d0b66-ec6a-4bac-a3e5-8b11060cb754',
    source: 'https://media.dacia.ro/uploads/Dacia%20-%20imagini%20articole%20importate/2026/SPRING/CP%20Deschidere%20Comenzi%20Dacia%20Spring.pdf?image=250', sourceName: 'Dacia România · comunicat de lansare'
  },
  {
    id: 'peugeot308', name: 'Peugeot 308', version: 'Style 1.5 BlueHDi 130 EAT8', category: 'diesel', engine: '1.5 diesel · 130 CP', transmission: 'automată', body: 'hatchback',
    price: 27550, consumption: '4,9 l/100 km · WLTP mixt indicat în configurator', energyRate: 4.9, energyUnit: 'litru motorină', seats: 5, size: 'medie', power: 130,
    description: 'Un hatchback diesel automat, de luat în calcul pentru utilizare regulată și drumuri mai lungi.',
    details: 'Motor 1.5 BlueHDi și cutie automată EAT8. Prețul este din lista de prețuri; verifică echiparea și oferta curentă la dealer.',
    caveat: 'Drumurile predominant foarte scurte pot fi nepotrivite pentru un diesel; întreabă service-ul despre utilizarea și întreținerea sistemului de emisii.',
    source: 'https://www.peugeot.ro/content/dam/peugeot/romania/preturi/Peugeot_308_MCA_V2-Lista-de-preturi-valabila-incepand-cu-luna-mai-2026.pdf', sourceName: 'Peugeot România · lista de prețuri'
  },
  {
    id: 'mazda3', name: 'Mazda3 Hatchback', version: 'Prime-Line 2.5 e-SKYACTIV G 140', category: 'mild hybrid', engine: '2.5 benzină mild hybrid · 140 CP', transmission: 'manuală', body: 'hatchback',
    price: 25490, consumption: 'consumul: verifică fișa configurației', seats: 5, size: 'medie', power: 140,
    comfortEquipment: 'Pilot automat adaptiv și afișaj pe parbriz, conform configuratorului Prime-Line.',
    description: 'Un hatchback pe benzină mild hybrid, fără încărcare la priză, cu motor de 2.488 cm³.',
    details: 'Cutie manuală cu 6 trepte și tracțiune față. Prime-Line include cameră spate și pilot automat adaptiv. Prețul este cel afișat pentru echiparea de bază.',
    caveat: 'Acest exemplar din catalog are cutie manuală; verifică prețul și dotările pentru o eventuală variantă automată.',
    safetyHistory: 'Mazda3 a obținut 5 stele Euro NCAP în 2019. Evaluarea este istorică; verifică valabilitatea și aplicabilitatea la configurația actuală.',
    safetySource: 'https://www.euroncap.com/assessments/0758/',
    source: 'https://www.mazda.ro/configurator/MAZDA3/5HB/', sourceName: 'Configurator Mazda România',
    extraSource: 'https://www.mazda.ro/modele/mazda3-sedan/', extraSourceName: 'Mazda România · tehnologia M Hybrid'
  },
  {
    id: 'mazda3sedan', name: 'Mazda3 Sedan', version: 'Prime-Line 2.5 e-SKYACTIV G 140', category: 'mild hybrid', engine: '2.5 benzină mild hybrid · 140 CP', transmission: 'manuală', body: 'sedan',
    price: 25490, consumption: 'consumul: verifică fișa configurației', seats: 5, size: 'medie', power: 140,
    description: 'Sedan pe benzină mild hybrid, fără încărcare la priză, cu cutie manuală.',
    details: 'Motor 2.5 e-SKYACTIV G, 140 CP și tracțiune față. Prețul de pornire este cel indicat pentru Prime-Line.',
    caveat: 'Această configurație are cutie manuală. Verifică prețul și dotările unei variante automate înainte de comandă.',
    source: 'https://www.mazda.ro/modele/mazda3-sedan/specificatii-si-comparatie/', sourceName: 'Mazda România · specificații și preț',
    extraSource: 'https://www.mazda.ro/modele/mazda3-sedan/', extraSourceName: 'Mazda România · Mazda3 Sedan'
  },
  {
    id: 'corollasedan', name: 'Toyota Corolla Sedan', version: 'Eco 1.8 Hybrid 140 e-CVT', category: 'full hybrid', engine: '1.8 full hybrid · 140 CP', transmission: 'automată', body: 'sedan',
    price: 25464.45, consumption: '4,4–4,7 l/100 km · WLTP mixt, în funcție de configurație', seats: 5, size: 'medie', power: 140,
    description: 'Sedan full hybrid cu transmisie automată, fără încărcare la priză.',
    details: 'Sistem hibrid de 140 CP și transmisie e-CVT. Prețul de referință este din lista Toyota pentru echiparea Eco Hybrid.',
    caveat: 'Lista de prețuri a fost valabilă în noiembrie 2026 și nu este ofertă actuală. Confirmă prețul și echiparea la dealer.',
    source: 'https://www.toyota.ro/content/dam/toyota/ro/nmsc/brosuri-liste-pret/liste-de-pret/Preturi_Corolla_Sedan_Hybrid.pdf', sourceName: 'Toyota România · listă de prețuri',
    extraSource: 'https://www.toyota.ro/new-cars/corolla-sedan', extraSourceName: 'Toyota România · Corolla Sedan'
  },
  {
    id: 'octavia', name: 'Škoda Octavia', version: 'Selection 1.5 TSI DSG mHEV · ofertă de stoc', category: 'mild hybrid', engine: '1.5 benzină mild hybrid · 150 CP', transmission: 'automată', body: 'liftback', bodyTypes: ['liftback', 'sedan'],
    price: 25275.04, consumption: 'consumul: verifică fișa vehiculului din stoc', seats: 5, size: 'medie', power: 150,
    description: 'Liftback cu profil de sedan, motor mild hybrid și transmisie automată DSG.',
    details: 'Motor 1.5 TSI de 150 CP și tracțiune față. Prețul este cel afișat pentru un vehicul Selection din stoc.',
    caveat: 'Prețul și disponibilitatea exemplarului pot fi condiționate de promoție sau finanțare; cere oferta completă și verifică echiparea.',
    source: 'https://shop.skoda.ro/search?mg=OCTAVIA', sourceName: 'Škoda România · oferte Octavia în stoc'
  },
  {
    id: 'xc40', name: 'Volvo XC40', version: 'Core B3 mild hybrid', category: 'mild hybrid', engine: 'benzină mild hybrid · 163 CP', transmission: 'automată', body: 'SUV',
    price: 46740, consumption: '6,6 l/100 km · WLTP mixt', energyRate: 6.6, energyUnit: 'litru benzină', seats: 5, size: 'medie', power: 163, bootLitres: 443,
    comfortEquipment: 'Suport lombar electric în patru direcții, conform paginii Volvo; confirmă echiparea la dealer.',
    description: 'SUV compact mild hybrid pe benzină, cu transmisie automată și tracțiune față.',
    details: 'B3: 163 CP, 5 locuri și portbagaj indicat de 443 l. Prețul de pornire Core și caracteristicile B3 provin din paginile Volvo; confirmă configurația exactă.',
    caveat: 'Nu necesită încărcare la priză. Confirmă prețul, dotările și disponibilitatea echipării B3 Core la dealer.',
    safetyHistory: 'XC40 a obținut 5 stele Euro NCAP în 2018. Evaluarea este istorică; verifică valabilitatea și aplicabilitatea la configurația actuală.',
    safetySource: 'https://www.euroncap.com/assessments/0725/',
    source: 'https://www.volvocars.com/ro/cars/xc40/', sourceName: 'Volvo România · XC40',
    extraSource: 'https://www.volvocars.com/ro/cars/xc40/specifications/', extraSourceName: 'Volvo România · specificații B3'
  },
  {
    id: 'xc60', name: 'Volvo XC60', version: 'Core B5 AWD mild hybrid', category: 'mild hybrid', engine: 'benzină mild hybrid · 250 CP', transmission: 'automată', body: 'SUV',
    price: 63160, consumption: '7,5 l/100 km · WLTP mixt', energyRate: 7.5, energyUnit: 'litru benzină', seats: 5, size: 'mare', power: 250, confirmedFeatures: ['awd'],
    comfortEquipment: 'Pilot automat adaptiv, indicat într-o ofertă Volvo pentru XC60 Core B5 AWD; confirmă dotările la dealer.',
    description: 'SUV de familie mild hybrid, cu transmisie automată și tracțiune integrală.',
    details: 'B5 AWD: 250 CP, cutie automată cu 8 trepte și 5 locuri. Prețul de pornire Core și caracteristicile B5 sunt afișate de Volvo România.',
    caveat: 'Este mai mare și mai scump decât XC40. Verifică dotările Core, dimensiunile și costurile de utilizare la dealer.',
    safetyHistory: 'XC60 a obținut 5 stele Euro NCAP în 2017. Evaluarea este expirată; nu reprezintă un test actual al acestei configurații.',
    safetySource: 'https://www.euroncap.com/assessments/0699/',
    source: 'https://www.volvocars.com/ro/cars/xc60/', sourceName: 'Volvo România · XC60',
    extraSource: 'https://www.volvocars.com/ro/cars/xc60/specifications/', extraSourceName: 'Volvo România · specificații B5',
    equipmentSource: 'https://ofertevolvo.ro/details/xc60-core-b5-p-at8-awd-21507'
  },
  {
    id: 'tesla3', name: 'Tesla Model 3', version: 'Tracțiune spate', category: 'electrică', engine: 'electric · tracțiune spate', transmission: 'automată', body: 'sedan',
    price: 36990, consumption: 'până la 572 km autonomie WLTP mixtă', rangeWltp: 572, seats: 5, size: 'medie',
    confirmedFeatures: ['heated', 'heatedWheel', 'panoramic', 'multimedia'], missingFeatures: ['awd', 'ventilated'],
    confirmedSafety: ['aeb', 'lane'],
    comfortEquipment: 'Scaune față și volan încălzite, conform Tesla.',
    description: 'Sedan electric cu tracțiune spate și autonomie oficială mai mare decât cea a unei electrice de oraș.',
    details: 'Echiparea de bază include cinci locuri, scaune față încălzite și volan încălzit. Prețul de pornire este cel afișat de Tesla România.',
    caveat: 'Autonomia WLTP nu garantează 400 km pe autostradă fără oprire. Verifică traseul, stațiile și dotările versiunii la comandă.',
    source: 'https://www.tesla.com/ro_ro/model3/design', sourceName: 'Tesla România · preț și configurație',
    extraSource: 'https://www.tesla.com/ro_RO/model3', extraSourceName: 'Tesla România · autonomie și dotări'
  },
  {
    id: 'mazda6e', name: 'Mazda6e', version: 'Takumi 2027 · 78 kWh', category: 'electrică', engine: 'electric · 258 CP · baterie 78 kWh', transmission: 'automată', body: 'liftback', bodyTypes: ['liftback', 'sedan'],
    price: 45290, promo: { price: 38290, until: '2026-12-31' }, consumption: 'până la 560 km autonomie WLTP mixtă', rangeWltp: 560, seats: 5, size: 'mare', power: 258, bootLitres: 336, towCapacity: 1500,
    confirmedFeatures: ['heated', 'ventilated', 'climate', 'panoramic', 'camera360', 'multimedia'], missingFeatures: ['awd'],
    confirmedSafety: ['aeb', 'camera', 'adaptiveCruise'],
    comfortEquipment: 'Scaune față încălzite și ventilate și climatizare automată pe două zone, conform Mazda.',
    description: 'Model electric cu hayon, tracțiune spate și baterie de 78 kWh, destinat și călătoriilor mai lungi.',
    details: 'Mazda6e Takumi 2027: 258 CP, încărcare rapidă DC de până la 200 kW, scaune față încălzite și ventilate, climatizare automată și monitorizare 360°.',
    caveat: 'Prețul promoțional este valabil în limita stocului și condițiilor Mazda până la 31.12.2026; confirmă-l la dealer. Autonomia la viteze de autostradă poate fi mult mai mică decât cea WLTP.',
    source: 'https://www.mazda.ro/configurator/MAZDA_6e/5HB/', sourceName: 'Mazda România · preț și echipare',
    extraSource: 'https://www.mazda.ro/modele/mazda-6e/', extraSourceName: 'Mazda România · autonomie și specificații'
  },
  {
    id: 'bmw320d', name: 'BMW 320d xDrive Sedan', version: '2.0 diesel · ofertă de stoc', category: 'diesel', engine: '2.0 diesel · 190 CP · tracțiune integrală', transmission: 'automată', body: 'sedan',
    price: 54531, consumption: '5,5 l/100 km · WLTP mixt', energyRate: 5.5, energyUnit: 'litru motorină', seats: 5, size: 'medie', power: 190, confirmedFeatures: ['awd'],
    description: 'Sedan diesel automat cu tracțiune integrală, conform ofertei BMW România.',
    details: 'Motor de 1.995 cm³, 190 CP și tracțiune xDrive. Prețul corespunde unui automobil nou din stoc, nu tuturor configurațiilor.',
    caveat: 'Stocul, dotările și prețul vehiculului concret se pot schimba; confirmă-le la BMW.',
    source: 'https://www.bmw.ro/ro-ro/sl/stocklocator/detail/018e91aa-7c95-7730-9929-7fcae1139abd', sourceName: 'BMW România · ofertă de stoc'
  },
  {
    id: 'audia3', name: 'Audi A3 Sportback', version: 'Advanced 35 TFSI S tronic · ofertă de stoc', category: 'mild hybrid', engine: '1.5 benzină mild hybrid · 150 CP', transmission: 'automată', body: 'hatchback',
    price: 34721.24, consumption: '5,4 l/100 km · WLTP mixt', energyRate: 5.4, energyUnit: 'litru benzină', seats: 5, size: 'medie', power: 150,
    description: 'Hatchback pe benzină mild hybrid, cu transmisie automată și tracțiune față.',
    details: 'Oferta Audi indică motorizarea 35 TFSI de 150 CP și cutia S tronic cu 7 trepte. Prețul este pentru un vehicul de stoc.',
    caveat: 'Verifică disponibilitatea vehiculului și echiparea exactă; alte exemplare pot avea alte prețuri.',
    source: 'https://shop.audi.ro/search/car/A-2026-0152027-RO', sourceName: 'Audi România · vehicul în stoc'
  },
  {
    id: 'audia3sedan', name: 'Audi A3 Limuzina', version: 'TFSI 110 kW S tronic · ofertă de stoc', category: 'mild hybrid', engine: '1.5 benzină mild hybrid · 150 CP', transmission: 'automată', body: 'sedan',
    price: 40865.33, consumption: '5,2 l/100 km · WLTP mixt', energyRate: 5.2, energyUnit: 'litru benzină', seats: 5, size: 'medie', power: 150,
    description: 'Sedan mild hybrid pe benzină cu transmisie automată S tronic și tracțiune față.',
    details: 'Motor 1.5 de 150 CP și cutie automată cu 7 trepte. Prețul corespunde unui automobil nou din stoc.',
    caveat: 'Verifică disponibilitatea, condițiile prețului și echiparea exemplarului la dealer.',
    source: 'https://shop.audi.ro/search/car/A-2026-0153922-RO', sourceName: 'Audi România · vehicul în stoc'
  },
  {
    id: 'mercedesa180', name: 'Mercedes-Benz A 180', version: '1.3 benzină · ofertă de stoc', category: 'benzină', engine: '1.3 benzină · 136 CP', transmission: 'automată', body: 'hatchback',
    price: 34490, consumption: 'consumul: verifică fișa vehiculului din stoc', seats: 5, size: 'medie', power: 136,
    description: 'Hatchback compact pe benzină, cu transmisie automată și tracțiune față.',
    details: 'Motor de 1.332 cm³ și 136 CP. Prețul provine din oferta unui dealer pentru un vehicul de stoc.',
    caveat: 'Oferta concretă poate fi retrasă; verifică prețul și dotările cu dealerul.',
    source: 'https://www.tiriacauto.ro/auto-noi/mercedes-benz/a/mercedes-benz-a-180-19-52655', sourceName: 'Țiriac Auto · Mercedes-Benz A 180'
  },
  {
    id: 'omoda5', name: 'OMODA 5', version: 'Confort 1.6 TGDI 7DCT', category: 'benzină', engine: '1.6 turbo benzină · 147 CP', transmission: 'automată', body: 'SUV',
    price: 27990, consumption: '7,0 l/100 km · WLTP mixt indicat în fișa modelului', energyRate: 7, energyUnit: 'litru benzină', seats: 5, size: 'medie', power: 147, bootLitres: 372,
    description: 'SUV compact pe benzină, cu transmisie automată cu dublu ambreiaj și tracțiune față.',
    details: 'Motor de 1.598 cm³ și 147 CP. Prețul de listă este din lista de prețuri pentru România; portbagajul este indicat la 372 l.',
    caveat: 'Verifică disponibilitatea, garanția și condițiile de service la dealer.',
    source: 'https://cmsimages.carusseldwt.com/cms/downloads/PROD/RO/Omoda/OJRO_0000/782952d9-89b3-4989-be83-169797ec369e/Omoda_5_Net.pdf', sourceName: 'OMODA România · listă de prețuri',
    extraSource: 'https://www.autocritica.ro/showroom/omoda/omoda-5/1-6-t-gdi-108kw-comfort-dct/', extraSourceName: 'Autocritica · fișă tehnică'
  },
  {
    id: 'jaecoo7', name: 'JAECOO 7', version: 'Premium 1.6 TGDI DCT', category: 'benzină', engine: '1.6 turbo benzină · 147 CP', transmission: 'automată', body: 'SUV',
    price: 32990, consumption: '7,0 l/100 km · WLTP mixt indicat în fișa modelului', energyRate: 7, energyUnit: 'litru benzină', seats: 5, size: 'medie', power: 147, bootLitres: 584,
    confirmedFeatures: ['heated', 'camera360', 'panoramic', 'wirelessCharge', 'electricSeats', 'electricTailgate'],
    comfortEquipment: 'Scaune față încălzite și reglaje electrice, conform listei pentru echiparea Premium.',
    description: 'SUV pe benzină cu cutie automată; prețul este cel de listă pentru echiparea Premium.',
    details: 'Motor de 1.598 cm³ și 147 CP. Lista de prețuri indică scaune față încălzite, cameră panoramică, plafon panoramic și hayon electric.',
    caveat: 'Verifică dotările și prețul configurației la dealer; prețul nu presupune o promoție.',
    source: 'https://eev.ro/assets/preturi/jaecoo7-pricelist.pdf', sourceName: 'JAECOO România · listă de prețuri',
    extraSource: 'https://www.autocritica.ro/showroom/jaecoo/7/1-6-tgdi-premium-dct/', extraSourceName: 'Autocritica · fișă tehnică'
  },
  {
    id: 'cherytiggo7', name: 'Chery Tiggo 7', version: 'Comfort 1.6 TGDI 7DCT', category: 'benzină', engine: '1.6 turbo benzină · 147 CP', transmission: 'automată', body: 'SUV',
    price: 27990, consumption: '7,0 l/100 km · WLTP mixt indicat pentru Comfort; verifică fișa exemplarului', seats: 5, size: 'medie', power: 147,
    description: 'SUV cu motor pe benzină și transmisie automată cu dublu ambreiaj.',
    details: 'Motor de 1.598 cm³, 147 CP și tracțiune față. Prețul de listă este cel din fișa dealerului pentru România.',
    caveat: 'Fișa este din iulie 2026; verifică lista actuală, disponibilitatea și dotările.',
    source: 'https://static.chery-iasi.ro/uploads/liste-preturi/TIGGO_7_ICE_FISA__V1.15---IULIE.pdf', sourceName: 'Chery Iași · fișă și listă de prețuri',
    extraSource: 'https://www.autocritica.ro/showroom/chery/tiggo-7/1-6-tgdi-147hp-comfort-7dct/', extraSourceName: 'Autocritica · fișă tehnică Comfort'
  },
  {
    id: 'mg3', name: 'MG3', version: 'Exclusive 1.5 Hybrid+ 194 CP', category: 'full hybrid', engine: '1.5 full hybrid · 194 CP', transmission: 'automată', body: 'hatchback',
    price: 21376, consumption: '4,4 l/100 km · WLTP mixt', energyRate: 4.4, energyUnit: 'litru benzină', seats: 5, size: 'mică', power: 194, warrantyYears: 7, bootLitres: 241, towCapacity: 500,
    confirmedFeatures: ['climate', 'heated', 'heatedWheel', 'multimedia', 'camera360'],
    confirmedSafety: ['aeb', 'blindspot', 'lane', 'camera', 'adaptiveCruise', 'crossTraffic', 'isofix'],
    comfortEquipment: 'Climatizare automată, scaune față și volan încălzite, conform ofertei MG.',
    description: 'Hatchback full hybrid, fără încărcare la priză, cu transmisie automată.',
    details: 'Sistem hibrid de 194 CP. Prețul este pentru un vehicul nou din stocul MG România, cu echipare Exclusive.',
    caveat: 'Verifică disponibilitatea exemplarului și condițiile garanției de 7 ani sau 150.000 km.',
    source: 'https://stocuri.mgmotor.ro/mg3-hev-5-usi-exclusive-1-5l-pfi-hev-194-cp-at-ID8130', sourceName: 'MG România · ofertă de stoc',
    extraSource: 'https://www.mgmotor.ro/servicii-post-vanzare/garantia-noastra', extraSourceName: 'MG România · garanție'
  },
  {
    id: 'geelyex5', name: 'Geely EX5', version: 'Max 60,22 kWh', category: 'electrică', engine: 'electric · 218 CP · baterie 60,22 kWh', transmission: 'automată', body: 'SUV',
    price: 42990, consumption: '425 km autonomie WLTP mixtă', rangeWltp: 425, seats: 5, size: 'medie', power: 218, bootLitres: 461,
    description: 'SUV electric cu tracțiune față și baterie de 60,22 kWh.',
    details: 'Echipare Max, 218 CP și portbagaj de 461 l, conform listei de prețuri a dealerului.',
    caveat: 'Autonomia WLTP nu garantează 400 km de autostradă fără încărcare. Verifică prețul și disponibilitatea.',
    source: 'https://geelysibiu.ro/wp-content/uploads/RO-EX5-New-Price-List-17.07.2026.pdf', sourceName: 'Geely Sibiu · listă de prețuri'
  },
  {
    id: 'ioniq5', name: 'Hyundai IONIQ 5', version: 'Premium 84 kWh 2WD', category: 'electrică', engine: 'electric · 229 CP · baterie 84 kWh', transmission: 'automată', body: 'SUV',
    price: 45375, consumption: 'autonomia și consumul: verifică fișa configurației', seats: 5, size: 'mare', power: 229,
    description: 'O electrică dintr-o clasă mai mare, cu baterie de 84 kWh și tracțiune pe două roți.',
    details: 'Echipare Premium, motor de 229 CP și baterie de 84 kWh. Preț recomandat fără a presupune un ecotichet.',
    caveat: 'Verifică autonomia, încărcarea și dimensiunile pentru versiunea și roțile alese.',
    source: 'https://www.hyundai-motor.ro/model/ioniq5/preturi', sourceName: 'Hyundai Auto România · prețuri'
  }
];

// Used-car guidance is model-level, not a catalog of vehicles currently for sale.
const usedCars = [
  {
    name: 'Dacia Logan', body: ['sedan'], seats: 5, size: 'mică', fuels: ['benzină', 'GPL', 'diesel'],
    price: [4500, 10500], maintenance: [1800, 3600], baseYear: 2019, featureSupport: { ventilated: 'not-offered' },
    engines: 'Benzină aspirată sau TCe pentru utilizare mixtă; GPL doar cu instalație și revizii documentate. Dieselul are sens mai ales la drumuri lungi.',
    watch: 'Verifică distribuția exactă după motor și VIN, ambreiajul, suspensia, pornirea la rece și eventualele pierderi de ulei. La GPL: etanșeitatea, injectoarele/reductorul și istoricul reviziilor instalației. Nu presupune că toate motoarele au aceeași distribuție.'
  },
  {
    name: 'Dacia Sandero', body: ['hatchback'], seats: 5, size: 'mică', fuels: ['benzină', 'GPL', 'diesel'],
    price: [5000, 12500], maintenance: [1900, 3800], baseYear: 2020, featureSupport: { ventilated: 'not-offered' },
    engines: 'Benzină pentru drumuri scurte și mixte; GPL poate reduce costul/km dacă instalația este întreținută și documentată.',
    watch: 'Controlează distribuția în funcție de codul motor, ambreiajul, suspensia și scurgerile. La GPL cere facturi pentru reviziile periodice și verifică funcționarea atât pe gaz, cât și pe benzină.'
  },
  {
    name: 'Dacia Duster', body: ['SUV'], seats: 5, size: 'medie', fuels: ['benzină', 'GPL', 'diesel', 'mild hybrid'],
    price: [7500, 17500], maintenance: [2600, 5200], baseYear: 2019, featureSupport: { ventilated: 'not-offered' },
    engines: 'Benzină/GPL pentru utilizare mixtă; diesel pentru rulaj extraurban mare. Alege 4x4 doar dacă îl vei folosi și bugetează revizia transmisiei.',
    watch: 'La 4x4 controlează cuplajul, cardanul și diferențialul; verifică ambreiajul, turbina și DPF/EGR la diesel, plus suspensia și urmele de utilizare off-road. Cere o verificare pe elevator.'
  },
  {
    name: 'Dacia Jogger', body: ['break'], seats: 7, size: 'mare', fuels: ['benzină', 'GPL', 'full hybrid'],
    price: [10500, 19000], maintenance: [2600, 5000], baseYear: 2022, featureSupport: { ventilated: 'not-offered' },
    engines: 'Benzină/GPL pentru cost de achiziție; full hybrid pentru trafic urban, cu diagnoză a sistemului hibrid.',
    watch: 'Verifică istoricul de utilizare cu 7 locuri, ambreiajul și suspensia spate, sistemul GPL dacă există și funcționarea/diagnoza hibridului. Confirmă că toate locurile și centurile sunt în acte.'
  },
  {
    name: 'Toyota Yaris', body: ['hatchback'], seats: 5, size: 'mică', fuels: ['benzină', 'full hybrid'],
    price: [7000, 17000], maintenance: [2200, 4500], baseYear: 2020, featureSupport: { ventilated: 'not-offered' },
    engines: 'Benzină sau full hybrid; hibridul este potrivit mai ales pentru oraș și trafic aglomerat.',
    watch: 'La hibrid cere raport de diagnoză pentru bateria de tracțiune și verificarea ventilatorului/răcirii; verifică bateria de 12 V, frânele și istoricul complet. Frecvența problemelor raportate diferă după anul de fabricație, motorizare și întreținere.'
  },
  {
    name: 'Toyota Corolla', body: ['sedan', 'hatchback', 'break'], seats: 5, size: 'medie', fuels: ['benzină', 'full hybrid', 'diesel'],
    price: [9500, 23000], maintenance: [2500, 5000], baseYear: 2020,
    engines: 'Benzină/full hybrid pentru oraș și utilizare mixtă; dieselurile mai vechi doar cu istoric bun și rulaj potrivit.',
    watch: 'La hibrid verifică bateria de tracțiune, ventilatorul și bateria de 12 V. Controlează frânele, suspensia și istoricul de service; unele generații/an-model pot avea probleme de baterie auxiliară, deci nu te baza doar pe reputația mărcii.'
  },
  {
    name: 'Toyota RAV4', body: ['SUV'], seats: 5, size: 'mare', fuels: ['benzină', 'full hybrid', 'plug-in hybrid', 'diesel'],
    price: [17500, 32000], maintenance: [3500, 7000], baseYear: 2019,
    engines: 'Full hybrid pentru utilizare mixtă; plug-in hybrid numai dacă poți încărca regulat. Dieselul vechi necesită verificări suplimentare de emisii.',
    watch: 'Cere diagnoză hibridă și raport de sănătate a bateriei; verifică bateria de 12 V, ventilatorul bateriei și cablajul de înaltă tensiune la AWD pentru coroziune/oxidare. Confirmă campaniile după VIN și inspectează frânele.'
  },
  {
    name: 'Škoda Octavia', body: ['sedan', 'liftback', 'break'], seats: 5, size: 'medie', fuels: ['benzină', 'diesel', 'mild hybrid', 'plug-in hybrid'],
    price: [8500, 24000], maintenance: [3000, 6500], baseYear: 2019,
    engines: 'Benzină pentru utilizare mixtă; diesel pentru drumuri lungi; DSG doar cu istoric de service și diagnoză a cutiei.',
    watch: 'Controlează pompa de apă/termostatul la unele TSI, DPF/EGR/AdBlue la diesel și funcționarea DSG la rece și la cald. Verifică după codul motor și codul cutiei, nu doar după denumirea comercială.'
  },
  {
    name: 'Volkswagen Golf', body: ['hatchback', 'break'], seats: 5, size: 'medie', fuels: ['benzină', 'diesel', 'mild hybrid', 'plug-in hybrid'],
    price: [8000, 23500], maintenance: [3000, 6500], baseYear: 2019,
    engines: 'TSI pentru mixt; TDI pentru autostradă și rulaj mare; DSG doar cu istoric și diagnoză. Mild hybrid/PHEV au complexitate suplimentară.',
    watch: 'Verifică DSG și istoricul schimburilor, răcirea/pompa de apă la unele TSI, DPF/EGR/AdBlue la TDI și sistemul de 48 V sau bateria PHEV după versiune. Cere scanare completă.'
  },
  {
    name: 'Hyundai Tucson', body: ['SUV'], seats: 5, size: 'mare', fuels: ['benzină', 'diesel', 'mild hybrid', 'full hybrid', 'plug-in hybrid'],
    price: [10000, 26000], maintenance: [3300, 6800], baseYear: 2019,
    engines: 'Benzină/full hybrid pentru mixt; diesel pentru drum lung. Verifică atent DCT la versiunile automate și bateria la HEV/PHEV.',
    watch: 'Testează cutia DCT în trafic lent și la plecarea în rampă; caută simptome de patinare sau smucituri. La diesel verifică DPF/EGR/AdBlue, la hibride diagnoza bateriei și istoricul campaniilor după VIN.'
  },
  {
    name: 'Kia Sportage', body: ['SUV'], seats: 5, size: 'mare', fuels: ['benzină', 'diesel', 'mild hybrid', 'full hybrid', 'plug-in hybrid'],
    price: [9500, 27000], maintenance: [3300, 7000], baseYear: 2019,
    engines: 'Benzină/full hybrid pentru utilizare mixtă; diesel pentru distanțe lungi. La automată, verifică explicit tipul transmisiei și istoricul ei.',
    watch: 'Controlează DCT pentru trepidații/smucituri, DPF/EGR/AdBlue la diesel și sistemul hibrid după diagnoză. Confirmă istoricul campaniilor și garanția rămasă în scris, în funcție de data primei înmatriculări.'
  },
  {
    name: 'Mazda3', body: ['hatchback', 'sedan'], seats: 5, size: 'medie', fuels: ['benzină', 'diesel', 'mild hybrid'],
    price: [8500, 20500], maintenance: [2800, 5800], baseYear: 2019,
    engines: 'Benzină aspirată pentru utilizare mixtă; diesel doar cu rulaj potrivit și verificare atentă a sistemului de emisii.',
    watch: 'Verifică rugina la generațiile mai vechi și dedesubt, istoricul uleiului, ambreiajul și transmisia automată. La diesel controlează DPF, EGR și nivelul/contaminarea uleiului.'
  },
  {
    name: 'Mazda CX-5', body: ['SUV'], seats: 5, size: 'mare', fuels: ['benzină', 'diesel', 'mild hybrid'],
    price: [14000, 28000], maintenance: [3500, 7200], baseYear: 2019,
    engines: 'Benzină pentru oraș și mixt; diesel doar la drumuri lungi, cu istoric clar. AWD adaugă cost și puncte de verificat.',
    watch: 'La diesel verifică DPF/regenerările, EGR și diluarea uleiului; la AWD controlează diferențialele și transmisia. Inspectează frânele, suspensia, coroziunea și istoricul schimburilor de ulei.'
  },
  {
    name: 'Nissan Qashqai', body: ['SUV'], seats: 5, size: 'medie', fuels: ['benzină', 'diesel', 'mild hybrid', 'full hybrid'],
    price: [8000, 23500], maintenance: [3000, 6500], baseYear: 2019,
    engines: 'Benzină/mild hybrid pentru mixt; full hybrid e-POWER pentru oraș și utilizare mixtă; diesel pentru autostradă. La automată verifică tipul transmisiei și cere istoricul exact.',
    watch: 'La unele generații/motoare verifică consumul de ulei și distribuția; la CVT/DCT caută smucituri, zgomote și dovada mentenanței. La diesel verifică DPF/EGR și evită exemplarele folosite preponderent pe distanțe scurte.'
  },
  {
    name: 'Renault Clio', body: ['hatchback'], seats: 5, size: 'mică', fuels: ['benzină', 'diesel', 'GPL', 'mild hybrid', 'full hybrid'],
    price: [5500, 17500], maintenance: [2300, 5000], baseYear: 2020, featureSupport: { ventilated: 'not-offered' },
    engines: 'Benzină/GPL pentru oraș și mixt; full hybrid pentru trafic urban; diesel pentru drumuri lungi.',
    watch: 'La EDC verifică plecarea de pe loc și schimbările lente; la motoarele TCe mai vechi verifică istoricul uleiului și consumul, la diesel DPF/EGR. Pentru GPL cere facturi și verificare de etanșeitate.'
  },
  {
    name: 'Renault Captur', body: ['SUV'], seats: 5, size: 'medie', fuels: ['benzină', 'diesel', 'GPL', 'mild hybrid', 'full hybrid', 'plug-in hybrid'],
    price: [8000, 20000], maintenance: [2800, 5800], baseYear: 2020,
    engines: 'Benzină/GPL pentru mixt; full hybrid în oraș; diesel la rulaj extraurban. PHEV are sens numai cu încărcare regulată.',
    watch: 'Verifică funcționarea EDC în trafic și la rece, electronica și sistemele multimedia; la diesel DPF/EGR, iar la GPL instalația și reviziile. La E-Tech/PHEV cere diagnoza sistemului și bateria.'
  },
  {
    name: 'Peugeot 208', body: ['hatchback'], seats: 5, size: 'mică', fuels: ['benzină', 'diesel', 'mild hybrid', 'electrică'],
    price: [6500, 17000], maintenance: [2600, 5500], baseYear: 2020, featureSupport: { ventilated: 'not-offered' },
    engines: 'Benzină pentru oraș/mixt; diesel pentru distanțe lungi; electrica numai dacă autonomia și încărcarea se potrivesc.',
    watch: 'La anumite motoare 1.2 PureTech cu distribuție umedă verifică istoricul uleiului, starea curelei și eventuale campanii după VIN; nu generaliza la toate generațiile. La diesel verifică AdBlue/DPF, iar la electrica raportul bateriei.'
  },
  {
    name: 'Peugeot 308', body: ['hatchback', 'break'], seats: 5, size: 'medie', fuels: ['benzină', 'diesel', 'mild hybrid', 'plug-in hybrid'],
    price: [7000, 20000], maintenance: [3000, 6500], baseYear: 2019,
    engines: 'Benzină pentru mixt; diesel pentru drum lung; hibrid/PHEV doar după diagnoza bateriei și sistemului de înaltă tensiune.',
    watch: 'La unele 1.2 PureTech verifică distribuția umedă și campaniile după VIN; la BlueHDi controlează AdBlue/DPF. Verifică transmisia automată și istoricul complet al reviziilor.'
  },
  {
    name: 'Ford Focus', body: ['hatchback', 'sedan', 'break'], seats: 5, size: 'medie', fuels: ['benzină', 'diesel', 'mild hybrid'],
    price: [7000, 19000], maintenance: [2900, 6200], baseYear: 2019,
    engines: 'Benzină pentru mixt; diesel pentru autostradă; mild hybrid pentru utilizare mixtă. Confirmă distribuția exactă după cod motor.',
    watch: 'Verifică distribuția și istoricul de ulei la EcoBoost, funcționarea cutiei automate în funcție de tip și DPF/EGR la diesel. Cere verificarea campaniilor și a eventualelor pierderi de lichid de răcire.'
  },
  {
    name: 'Ford Puma', body: ['SUV'], seats: 5, size: 'mică', fuels: ['benzină', 'mild hybrid'],
    price: [10500, 21000], maintenance: [2800, 6000], baseYear: 2021,
    engines: 'Mild hybrid pe benzină pentru utilizare mixtă; verifică sistemul de 48 V și cutia în funcție de versiune.',
    watch: 'Cere documentele pentru distribuția motorului exact, verifică bateria de 48 V, ambreiajul/automata și funcționarea sistemelor electrice. Controlează suspensia și urmele de reparații după accidente.'
  },
  {
    name: 'Ford Kuga', body: ['SUV'], seats: 5, size: 'mare', fuels: ['benzină', 'diesel', 'mild hybrid', 'full hybrid', 'plug-in hybrid'],
    price: [11500, 29000], maintenance: [3500, 7600], baseYear: 2019,
    engines: 'Benzină/full hybrid pentru utilizare mixtă; diesel pentru drumuri lungi; PHEV numai cu acces la încărcare și raport de baterie.',
    watch: 'Verifică transmisia automată și istoricul schimburilor, DPF/EGR/AdBlue la diesel și bateria/încărcarea la PHEV. Confirmă campaniile după VIN și testează sistemele de asistență.'
  },
  {
    name: 'Suzuki Vitara', body: ['SUV'], seats: 5, size: 'medie', fuels: ['benzină', 'mild hybrid'],
    price: [8500, 19500], maintenance: [2600, 5400], baseYear: 2019,
    engines: 'Benzină sau mild hybrid; ALLGRIP doar dacă ai nevoie de 4x4 și după verificarea transmisiei.',
    watch: 'La ALLGRIP inspectează cuplajul, diferențialul și anvelopele identice pe toate roțile; verifică bateria mild hybrid, ambreiajul și coroziunea dedesubt.'
  },
  {
    name: 'BMW Seria 3', body: ['sedan', 'break'], seats: 5, size: 'mare', fuels: ['benzină', 'diesel', 'mild hybrid', 'plug-in hybrid'],
    price: [10000, 31000], maintenance: [5000, 11000], baseYear: 2019,
    engines: 'Alege motorizarea după trasee și verifică istoricul specialist; diesel pentru rulaj lung, benzină/hibrid pentru utilizare mixtă.',
    watch: 'Verifică distribuția la motoarele cu risc cunoscut după cod și an, DPF/EGR/AdBlue la diesel, scurgerile, transmisia și sistemul xDrive. Bugetează diagnoză independentă și rezervă pentru piese premium.'
  },
  {
    name: 'Volvo XC40', body: ['SUV'], seats: 5, size: 'medie', fuels: ['benzină', 'diesel', 'mild hybrid', 'plug-in hybrid', 'electrică'],
    price: [15000, 33000], maintenance: [4800, 10000], baseYear: 2020,
    engines: 'Benzină/mild hybrid pentru mixt; PHEV/electrică numai după testul bateriei și potrivirea încărcării.',
    watch: 'Cere diagnoză pentru modulele electronice și sistemul de propulsie, verifică transmisia, suspensia și istoricul actualizărilor software. La PHEV/EV solicită raport de sănătate a bateriei; piesele și manopera sunt de clasă premium.'
  },
  {
    name: 'Dacia Logan', generation: '2010–2016', years: [2010, 2016], priceReferenceAge: 13, priceReferenceMileage: 200000,
    body: ['sedan'], seats: 5, size: 'mică', fuels: ['benzină', 'GPL', 'diesel'], featureSupport: { ventilated: 'not-offered' },
    price: [2500, 5500], maintenance: [2000, 4000], maintenanceReferenceAge: 13,
    engines: 'Benzină aspirată pentru costuri simple; GPL doar cu instalație și acte în regulă. Dieselul vechi are sens doar la rulaj extraurban și cu emisii în stare bună.',
    watch: 'Verifică distribuția după codul motor, ambreiajul, caseta de direcție, suspensia și coroziunea. La GPL cere facturi, verificarea etanșeității și confirmarea valabilității rezervorului.'
  },
  {
    name: 'Dacia Sandero', generation: '2010–2016', years: [2010, 2016], priceReferenceAge: 13, priceReferenceMileage: 200000,
    body: ['hatchback'], seats: 5, size: 'mică', fuels: ['benzină', 'GPL', 'diesel'], featureSupport: { ventilated: 'not-offered' },
    price: [3000, 6000], maintenance: [2100, 4200], maintenanceReferenceAge: 13,
    engines: 'Benzină aspirată pentru utilizare urbană și mixtă; GPL numai cu revizii documentate. Dieselul este de luat în calcul la drumuri lungi.',
    watch: 'Controlează distribuția conform motorului, ambreiajul, instalația electrică și rugina la praguri/aripi. Probează la rece și verifică funcționarea pe benzină și GPL.'
  },
  {
    name: 'Renault Clio', generation: '2010–2016', years: [2010, 2016], priceReferenceAge: 13, priceReferenceMileage: 200000,
    body: ['hatchback'], seats: 5, size: 'mică', fuels: ['benzină', 'diesel', 'GPL'],
    price: [2500, 6500], maintenance: [2200, 4500], maintenanceReferenceAge: 13,
    engines: 'Benzină pentru oraș; diesel pentru navetă și drumuri lungi; GPL doar dacă instalația este omologată și întreținută.',
    watch: 'Verifică ambreiajul, distribuția după motorizare, electronica și suspensia. La diesel inspectează DPF/EGR, iar la automată testează cutia la rece și în trafic lent.'
  },
  {
    name: 'Opel Astra', generation: '2010–2016', years: [2010, 2016], priceReferenceAge: 13, priceReferenceMileage: 200000,
    body: ['hatchback', 'sedan', 'break'], seats: 5, size: 'medie', fuels: ['benzină', 'diesel'],
    price: [2800, 6500], maintenance: [2800, 5500], maintenanceReferenceAge: 13,
    engines: 'Benzină pentru utilizare mixtă; diesel pentru rulaj anual mare, după verificarea sistemului de emisii.',
    watch: 'Inspectează sistemul de răcire, scurgerile, ambreiajul și suspensia; la diesel verifică DPF/EGR și turbina. Cere diagnoză pentru erori și verifică rugina pe dedesubt.'
  },
  {
    name: 'Ford Focus', generation: '2010–2016', years: [2010, 2016], priceReferenceAge: 13, priceReferenceMileage: 200000,
    body: ['hatchback', 'sedan', 'break'], seats: 5, size: 'medie', fuels: ['benzină', 'diesel'],
    price: [3000, 7500], maintenance: [2800, 6000], maintenanceReferenceAge: 13,
    engines: 'Benzină aspirată pentru simplitate; diesel pentru distanțe lungi, cu DPF și EGR funcționale.',
    watch: 'Verifică distribuția după motor, scurgerile și ambreiajul. La automată cere istoric și diagnoză a transmisiei; inspectează DPF/EGR la diesel și coroziunea.'
  },
  {
    name: 'Volkswagen Golf', generation: '2010–2016', years: [2010, 2016], priceReferenceAge: 13, priceReferenceMileage: 200000,
    body: ['hatchback', 'break'], seats: 5, size: 'medie', fuels: ['benzină', 'diesel'],
    price: [4000, 8500], maintenance: [3000, 6200], maintenanceReferenceAge: 13,
    engines: 'TSI pentru mixt și TDI pentru drumuri lungi; DSG numai cu istoric verificabil și test la rece/la cald.',
    watch: 'Cere verificare după codul motor pentru consum de ulei, distribuție și răcire. La diesel verifică DPF/EGR, iar la DSG istoricul schimburilor și eventualele șocuri.'
  },
  {
    name: 'Škoda Octavia', generation: '2010–2016', years: [2010, 2016], priceReferenceAge: 13, priceReferenceMileage: 200000,
    body: ['sedan', 'liftback', 'break'], seats: 5, size: 'medie', fuels: ['benzină', 'diesel'],
    price: [3500, 8500], maintenance: [3000, 6500], maintenanceReferenceAge: 13,
    engines: 'Benzină pentru utilizare mixtă; diesel pentru rulaj mare. DSG necesită istoric clar și diagnoză.',
    watch: 'Verifică pompa de apă/termostatul la unele TSI, DPF/EGR la diesel și cutia DSG la rece și la cald. Confirmă codurile motorului și transmisiei, nu doar denumirea.'
  },
  {
    name: 'Hyundai i30', generation: '2011–2016', years: [2011, 2016], priceReferenceAge: 12.5, priceReferenceMileage: 200000,
    body: ['hatchback', 'break'], seats: 5, size: 'medie', fuels: ['benzină', 'diesel'],
    price: [4000, 8000], maintenance: [2600, 5200], maintenanceReferenceAge: 12.5,
    engines: 'Benzină aspirată pentru utilizare mixtă; diesel pentru drum lung, cu istoric de service și emisii verificate.',
    watch: 'Controlează ambreiajul, direcția, suspensia și rugina. La diesel verifică DPF/EGR și turbina; la automată testează schimbările și cere diagnoză.'
  },
  {
    name: 'Toyota Auris', generation: '2010–2016', years: [2010, 2016], priceReferenceAge: 13, priceReferenceMileage: 200000,
    body: ['hatchback', 'break'], seats: 5, size: 'medie', fuels: ['benzină', 'diesel', 'full hybrid'],
    price: [4000, 9000], maintenance: [2800, 5800], maintenanceReferenceAge: 13,
    engines: 'Benzină sau full hybrid pentru mixt/oraș; diesel numai pentru drumuri lungi și cu istoric complet.',
    watch: 'La hibrid solicită diagnoza bateriei de tracțiune, ventilatorului și bateriei de 12 V. La diesel verifică DPF/EGR; inspectează frânele, suspensia și istoricul reviziilor.'
  },
  {
    name: 'Dacia Duster', generation: '2010–2016', years: [2010, 2016], priceReferenceAge: 13, priceReferenceMileage: 200000,
    body: ['SUV'], seats: 5, size: 'medie', fuels: ['benzină', 'GPL', 'diesel'], awd: true,
    price: [5000, 13000], maintenance: [3000, 6000], maintenanceReferenceAge: 13,
    engines: 'Benzină/GPL pentru utilizare mixtă; diesel pentru rulaj extraurban. Au existat versiuni 4x2 și 4x4; verifică tracțiunea după VIN.',
    watch: 'La 4x4 controlează cuplajul, cardanul și diferențialul. Verifică ambreiajul, turbina și DPF/EGR la diesel, plus suspensia și urmele de utilizare off-road.'
  },
  {
    name: 'Toyota RAV4', generation: '2010–2016', years: [2010, 2016], priceReferenceAge: 13, priceReferenceMileage: 200000,
    body: ['SUV'], seats: 5, size: 'mare', fuels: ['benzină', 'diesel', 'full hybrid'], awd: true,
    price: [5500, 14000], maintenance: [3500, 7000], maintenanceReferenceAge: 13,
    engines: 'Benzină sau diesel; verifică tracțiunea exactă, iar la hibridele târzii raportul bateriei și eligibilitatea versiunii.',
    watch: 'Controlează transmisia și sistemul AWD, rugina dedesubt și suspensia. La diesel inspectează DPF/EGR și istoricul distribuției; confirmă configurația după VIN.'
  },
  {
    name: 'Mitsubishi ASX', generation: '2010–2016', years: [2010, 2016], priceReferenceAge: 13, priceReferenceMileage: 200000,
    body: ['SUV'], seats: 5, size: 'medie', fuels: ['benzină', 'diesel'], awd: true,
    price: [4500, 11000], maintenance: [3200, 6500], maintenanceReferenceAge: 13,
    engines: 'Benzină pentru mixt; diesel pentru drumuri lungi. Au existat configurații 2WD și 4WD, deci confirmă versiunea.',
    watch: 'Verifică turbina, DPF/EGR și ambreiajul la diesel; la 4WD testează cuplajul și diferențialul. Inspectează coroziunea și disponibilitatea pieselor pentru exemplarul concret.'
  },
  {
    name: 'Subaru Forester', generation: '2010–2016', years: [2010, 2016], priceReferenceAge: 13, priceReferenceMileage: 200000,
    body: ['SUV'], seats: 5, size: 'mare', fuels: ['benzină', 'diesel', 'GPL'], awd: true,
    price: [4500, 12500], maintenance: [4200, 8500], maintenanceReferenceAge: 13,
    engines: 'Benzină pentru utilizare mixtă; GPL numai cu montaj documentat. Dieselul boxer cere verificare specializată și istoric convingător.',
    watch: 'Solicită inspecție la specialist Subaru pentru motor, transmisie și AWD. Verifică scurgerile, ambreiajul, diferențialele, coroziunea și compatibilitatea/omologarea instalației GPL.'
  },
  {
    name: 'Renault Talisman', generation: '2015–2022', years: [2015, 2022], priceReferenceAge: 7, priceReferenceMileage: 120000,
    body: ['sedan', 'break'], seats: 5, size: 'mare', fuels: ['benzină', 'diesel'], powerRange: [110, 225], comfortPotential: true,
    price: [10500, 22000], maintenance: [3800, 7600], featureSupport: { ventilated: 'some-trims' },
    engines: '1.6/1.8 TCe pe benzină și 1.6/2.0 dCi diesel, în funcție de an; echipările superioare pot include scaune ventilate.',
    watch: 'Verifică EDC la rece și la cald, istoricul schimburilor, DPF/EGR/AdBlue la diesel și electronica scaunelor/masajului. Confirmă după VIN echiparea exactă și că ventilația este funcțională.'
  },
  {
    name: 'Peugeot 508', generation: '2018–2024', years: [2018, 2024], priceReferenceAge: 7, priceReferenceMileage: 120000,
    body: ['sedan', 'liftback', 'break'], seats: 5, size: 'mare', fuels: ['benzină', 'diesel', 'plug-in hybrid'], powerRange: [130, 225], comfortPotential: true,
    price: [10000, 24500], maintenance: [4000, 8200],
    engines: '1.5/2.0 BlueHDi diesel, 1.6 PureTech pe benzină și plug-in hybrid la generația recentă; echiparea diferă mult după an.',
    watch: 'Scaunele ventilate nu sunt confirmate în acest ghid pentru 508: verifică documentația și comenzile exemplarului înainte să-l consideri potrivit. Controlează transmisia automată, sistemele AdBlue/DPF la diesel și bateria/încărcarea la PHEV.'
  },
  {
    name: 'Volkswagen Passat', generation: '2014–2023', years: [2014, 2023], priceReferenceAge: 7, priceReferenceMileage: 120000,
    body: ['sedan', 'break'], seats: 5, size: 'mare', fuels: ['benzină', 'diesel', 'plug-in hybrid'], powerRange: [120, 272], comfortPotential: true,
    price: [11500, 27000], maintenance: [4000, 8200], featureSupport: { ventilated: 'some-trims' },
    engines: '1.5 TSI pe benzină, 2.0 TDI diesel și GTE plug-in hybrid la anii compatibili; ventilația scaunelor depinde de echipare/opțiuni.',
    watch: 'La DSG cere istoric și diagnoză; la diesel verifică DPF/EGR/AdBlue, iar la GTE bateria și încărcarea. Ventilația este disponibilă doar pe unele echipări sau cu anumite opțiuni: confirmă prin VIN și probă.'
  },
  {
    name: 'Ford Mondeo', generation: '2014–2022', years: [2014, 2022], priceReferenceAge: 7, priceReferenceMileage: 120000,
    body: ['sedan', 'break'], seats: 5, size: 'mare', fuels: ['benzină', 'diesel', 'full hybrid'], powerRange: [120, 240], comfortPotential: true,
    price: [12500, 24000], maintenance: [4200, 8500], featureSupport: { ventilated: 'some-trims' },
    engines: '2.0 Hybrid pe anumiți ani, 1.5 EcoBoost pe benzină și 2.0 TDCi diesel; scaunele ventilate sunt de căutat în special la Vignale.',
    watch: 'Verifică istoricul cutiei și sistemului hibrid, DPF/EGR la diesel și electronica scaunelor. Pentru Vignale cu ventilație, cere confirmare după VIN și testează fiecare treaptă de ventilare.'
  },
  {
    name: 'Mazda6', generation: '2012–2023', years: [2012, 2023], priceReferenceAge: 7, priceReferenceMileage: 120000,
    body: ['sedan', 'break'], seats: 5, size: 'mare', fuels: ['benzină', 'diesel'], powerRange: [145, 194], comfortPotential: true,
    price: [13500, 27000], maintenance: [3800, 8000], featureSupport: { ventilated: 'some-trims' },
    engines: '2.0/2.5 Skyactiv-G pe benzină și 2.2 Skyactiv-D diesel; scaunele ventilate pot exista în echipări superioare, în funcție de an și piață.',
    watch: 'Verifică atent 2.2 diesel: DPF, diluarea uleiului și istoricul reviziilor; inspectează rugina, suspensia și transmisia. Confirmă dacă echiparea concretă are scaune ventilate, deoarece dotarea diferă după piață.'
  },
  {
    name: 'Škoda Superb', generation: '2015–2023', years: [2015, 2023], priceReferenceAge: 7, priceReferenceMileage: 120000,
    body: ['sedan', 'liftback', 'break'], seats: 5, size: 'mare', fuels: ['benzină', 'diesel', 'plug-in hybrid'], powerRange: [120, 280], comfortPotential: true,
    price: [11500, 27000], maintenance: [3900, 8000], featureSupport: { ventilated: 'some-trims' },
    engines: '1.5/2.0 TSI pe benzină, 2.0 TDI diesel și iV plug-in hybrid la anii compatibili; unele echipări L&K pot avea ventilație în scaune.',
    watch: 'Controlează DSG și sistemul de răcire la TSI, DPF/EGR/AdBlue la diesel și bateria/încărcarea la iV. Confirmă echiparea L&K și ventilația prin VIN; denumirea nivelului nu garantează identic dotările în toate piețele.'
  }
];

// Warranty coverage can differ between the standard warranty and later extensions.
const warrantyPrograms = {
  toyota: {
    years: 10, km: 200000,
    text: '3 ani / 100.000 km standard, apoi Toyota Extracare până la 6 ani / 200.000 km; Toyota Relax poate continua până la 10 ani / 200.000 km, prin activări după revizii periodice la Toyota România. Relax este gratuit, dar reviziile sunt plătite; acoperirea și condițiile diferă.',
    source: 'https://www.toyota.ro/owners/warranty/toyota-relax'
  },
  kia: { years: 7, km: 150000, text: 'Garanție vehicul nou: 7 ani / 150.000 km, primul termen atins; întreținere regulată și condițiile carnetului de garanție.', source: 'https://www.kia.ro/modele/sportage' },
  chery: { years: 7, km: 150000, text: 'Garanție mecanică: 7 ani / 150.000 km, primul termen atins, sau 2 ani fără limită de kilometri. Verifică excluderile.', source: 'https://cheryromania.ro/service/' },
  omoda: { years: 7, km: 150000, text: 'Garanție de fabrică: 7 ani / 150.000 km. Pentru persoane fizice, primii doi ani nu au limită de kilometri; verifică excluderile.', source: 'https://www.omoda-jaecoo.ro/serviciu/garantie' },
  hyundai: { years: 5, text: '5 ani fără limită de kilometri, pentru autoturismele eligibile; anumite utilizări comerciale sunt exceptate. Verifică condițiile.', source: 'https://www.hyundai-motor.ro/garantia-hyundai' },
  mg: { years: 7, km: 150000, text: 'Garanție vehicul: 7 ani / 150.000 km, primul termen atins; verifică excluderile și condițiile.', source: 'https://www.mgmotor.ro/servicii-post-vanzare/garantia-noastra' },
  nissan: { years: 6, initialYears: 3, initialKm: 100000, extensionYears: 3, until: '2026-12-31', fallback: 'nissanBase', text: 'Oferta Nissan indică până la 6 ani: 3 ani / 100.000 km de la producător, urmați de 3 ani fără limită de kilometri de la importator. Extensia începe la atingerea primei limite a garanției inițiale; durata totală poate fi mai mică de 6 ani. Verifică valabilitatea și excluderile pentru utilizări speciale.', source: 'https://www.nissan.ro/promotii/oferte.html' },
  nissanBase: { years: 3, km: 100000, text: 'Garanția producătorului: 3 ani / 100.000 km, primul termen atins. Oferta pentru extensia importatorului trebuie reconfirmată după 31.12.2026.', source: 'https://www.nissan.ro/promotii/oferte.html' },
  renault: { years: 5, km: 200000, initialYears: 3, initialKm: 100000, extensionYears: 2, text: 'Garanție constructor 3 ani / 100.000 km; contractul de servicii Renault Adagio, contra cost, poate prelungi acoperirea până la 5 ani, în limita planului ales, până la 200.000 km. Confirmă eligibilitatea, condițiile și costul extensiei, care nu este inclus în prețul mașinii.', source: 'https://www.renault.ro/servicii-renault-adagio.html' },
  dacia: { years: 5, km: 200000, initialYears: 3, initialKm: 100000, extensionYears: 2, text: 'Garanție producător 3 ani / 100.000 km; contractul Dacia Extenso, contra cost, poate prelungi acoperirea cu până la 2 ani, în limita planului ales, până la 200.000 km. Confirmă eligibilitatea, condițiile și costul extensiei, care nu este inclus în prețul mașinii.', source: 'https://www.dacia.ro/servicii/servicii-dacia-extenso.html' },
  peugeot: { years: 4, km: 100000, text: 'Garanție pentru defecte de fabricație la autoturisme noi: 4 ani / 100.000 km, primul termen atins. Bateria de tracțiune a hibridelor sau electricelor are acoperire separată de 8 ani / 160.000 km; verifică excluderile.', source: 'https://www.peugeot.ro/intretinere-si-service/asistenta-garantii/garantie.html' },
  fordPuma: { years: 5, km: 100000, text: 'Ford Protect 2+3 ani / 100.000 km este o extensie contra cost, achiziționată înainte de prima revizie sau de împlinirea unui an, primul termen atins. Confirmă eligibilitatea și prețul; nu este inclus în prețul mașinii.', source: 'https://www.ford.ro/service/masina-mea/garantii/ford-protect/vehicule-noi' },
  fordKuga: { years: 8, km: 160000, text: 'Ford Protect pentru Kuga FHEV: opțiunea 2+6 ani / 160.000 km este disponibilă la cerere și contra cost, cu achiziție înainte de prima revizie sau de împlinirea unui an, primul termen atins. Confirmă prețul și eligibilitatea; costul nu este inclus în prețul mașinii.', source: 'https://www.ford.ro/service/masina-mea/garantii/ford-protect/vehicule-noi' }
};

const warrantyByCar = {
  logan: 'dacia', 'logan-ecog-essential': 'dacia', 'logan-journey-tce': 'dacia', 'logan-journey-ecog': 'dacia', 'logan-journey-ecog-auto': 'dacia', 'logan-journey-ecog-winter': 'dacia', 'logan-journey-ecog-auto-winter': 'dacia',
  sandero: 'dacia', 'sandero-ecog-clima': 'dacia', 'sandero-tce-clima': 'dacia', 'sandero-stepway-ecog': 'dacia', duster: 'dacia', 'duster-tribrid-awd': 'dacia', bigster: 'dacia', jogger: 'dacia',
  'rav4-hev-awd': 'toyota', yariscross: 'toyota', rav4: 'toyota', toyotachr: 'toyota', yaris: 'toyota', corollasedan: 'toyota',
  'sportage-petrol-awd': 'kia', 'sportage-hev-awd': 'kia', sportage: 'kia',
  tiggo4: 'chery', cherytiggo7: 'chery', omoda5: 'omoda', jaecoo7: 'omoda',
  tucson: 'hyundai', ioniq5: 'hyundai', mgzs: 'mg', mg3: 'mg',
  fordpuma: 'fordPuma', fordkuga: 'fordKuga',
  'nissan-juke-ndesign': 'nissan', 'nissan-qashqai-manual': 'nissan', 'nissan-qashqai-auto': 'nissan', 'nissan-qashqai-epower': 'nissan', 'nissan-xtrail-awd': 'nissan',
  clio: 'renault', 'renault-clio-ecog-auto': 'renault', 'renault-captur-gpl': 'renault', 'renault-captur-mhev': 'renault', 'renault-captur-hev': 'renault', 'renault-symbioz-gpl': 'renault', 'renault-symbioz-mhev-manual': 'renault', 'renault-symbioz-hev': 'renault', 'renault-symbioz-mhev-auto': 'renault', 'renault-austral-mhev': 'renault', 'renault-austral-hev': 'renault', 'renault5-electric': 'renault',
  peugeot308: 'peugeot', 'peugeot208-petrol': 'peugeot', 'peugeot2008-petrol': 'peugeot', 'peugeot2008-mhev110': 'peugeot', 'peugeot2008-mhev145': 'peugeot', 'peugeot3008-mhev': 'peugeot', 'peugeot3008-phev': 'peugeot', 'peugeot5008-mhev': 'peugeot', 'peugeot408-mhev': 'peugeot'
};
