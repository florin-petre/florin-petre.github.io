'use strict';

const $ = (selector) => document.querySelector(selector);
const welcome = $('#welcome');
const quiz = $('#quiz');
const results = $('#results');
const form = $('#quiz-form');
const answers = {};
let step = 0;

const groups = [
  {
    title: 'Să începem cu bugetul.', description: 'Mai întâi, câteva repere despre achiziție. Restul detaliilor le descoperim pe parcurs.',
    questions: [
      { id: 'condition', title: 'Ce fel de mașină cauți?', type: 'single', required: true, options: [['new', 'Nouă'], ['used', 'Second-hand'], ['both', 'Sunt deschis la ambele']] },
      { id: 'budget', title: 'Care este bugetul maxim de achiziție?', type: 'number', required: true, min: 1, max: 10000000, unit: 'EUR', hint: 'Preț total, cu TVA. Pentru comparație folosim prețurile de referință în euro.' },
      { id: 'age', title: 'Ce vechime maximă accepți pentru o mașină second-hand?', type: 'number', min: 0, max: 100, unit: 'ani', when: a => a.condition === 'used' || a.condition === 'both' },
      { id: 'mileage', title: 'Ce kilometraj maxim accepți pentru o mașină second-hand?', type: 'number', min: 0, max: 2000000, unit: 'km', when: a => a.condition === 'used' || a.condition === 'both' },
      { id: 'maintenance', title: 'Cât ai aloca anual pentru întreținere și reparații?', type: 'number', min: 0, max: 1000000, unit: 'RON / an', hint: 'Fără combustibil, asigurare și taxe.' },
      { id: 'runningCost', title: 'Cât de mult contează costul total de utilizare?', type: 'single', options: [['low', 'Contează puțin'], ['medium', 'Contează'], ['high', 'Este o prioritate']] }
    ]
  },
  {
    title: 'Cum arată drumurile tale?', description: 'De la drumurile de zi cu zi până la escapadele de weekend.',
    questions: [
      { id: 'annualKm', title: 'Câți kilometri parcurgi într-un an?', type: 'number', min: 1, max: 500000, unit: 'km / an' },
      { id: 'driving', title: 'Unde parcurgi majoritatea kilometrilor?', type: 'single', options: [['city', 'În oraș'], ['rural', 'În afara orașului'], ['highway', 'Pe autostradă'], ['mixed', 'Mixt']] },
      { id: 'tripLength', title: 'Cât de lung este un drum obișnuit?', type: 'single', options: [['short', 'Sub 5 km'], ['medium', '5–20 km'], ['long', '20–50 km'], ['verylong', '50–150 km'], ['150to300', '150–300 km'], ['300to400', '300–400 km'], ['over400', 'Peste 400 km']] },
      { id: 'longTrips', title: 'Cât de des faci drumuri lungi?', type: 'single', options: [['rare', 'Rar'], ['monthly', 'Lunar'], ['weekly', 'Săptămânal'], ['daily', 'Aproape zilnic']] },
      { id: 'road', title: 'Pe ce fel de drumuri circuli?', type: 'single', options: [['paved', 'Mai ales asfalt'], ['unpaved', 'Și drumuri neasfaltate'], ['difficult', 'Drumuri dificile sau cu zăpadă']] },
      { id: 'tow', title: 'Ai nevoie să tractezi o remorcă sau o rulotă?', type: 'single', options: [['no', 'Nu'], ['sometimes', 'Ocazional'], ['often', 'Frecvent'], ['unknown', 'Nu știu încă']] }
    ]
  },
  {
    title: 'Viața de zi cu zi.', description: 'Spațiul și încărcarea contează diferit pentru fiecare.',
    questions: [
      { id: 'home', title: 'Unde și în ce tip de locuință stai?', type: 'single', options: [['house-city', 'La casă, în oraș'], ['apartment-city', 'La bloc, în oraș'], ['house-village', 'La casă, la sat'], ['apartment-village', 'La bloc, la sat'], ['other', 'Altă situație']] },
      { id: 'charging', title: 'Unde ai acces practic la încărcare?', type: 'multi', options: [['home', 'Acasă'], ['work', 'La serviciu'], ['public', 'La stații publice'], ['none', 'Nu am acces'], ['unknown', 'Nu știu']] },
      { id: 'chargingStops', title: 'Cum te împaci cu opririle pentru încărcare la drum lung?', type: 'single', options: [['few', 'Prefer cât mai puține'], ['accept', 'Le accept'], ['unknown', 'Nu știu încă']] },
      { id: 'passengers', title: 'Câte persoane călătoresc de obicei în mașină, inclusiv șoferul?', type: 'single', options: [['1', '1'], ['2', '2'], ['3', '3'], ['4', '4'], ['5', '5'], ['6', '6 sau mai multe']] },
      { id: 'children', title: 'Ai nevoie de spațiu pentru scaune de copii?', type: 'single', options: [['0', 'Nu'], ['1', 'Unul'], ['2', 'Două'], ['3', 'Trei sau mai multe']] },
      { id: 'luggage', title: 'Ce bagaje transporți de obicei?', type: 'multi', options: [['shopping', 'Cumpărături'], ['suitcase', 'Valize'], ['stroller', 'Cărucior'], ['sports', 'Echipament sportiv'], ['tools', 'Unelte'], ['bulky', 'Obiecte voluminoase']] },
      { id: 'animals', title: 'Transporți animale?', type: 'single', options: [['no', 'Nu'], ['sometimes', 'Ocazional'], ['often', 'Frecvent']] },
      { id: 'parking', title: 'Ai restricții privind dimensiunea mașinii?', type: 'single', options: [['small', 'Da, am nevoie de o mașină mică'], ['none', 'Nu am restricții'], ['unknown', 'Nu știu']] }
    ]
  },
  {
    title: 'Ce îți place la o mașină?', description: 'Nu trebuie să ai deja toate răspunsurile. Poți lăsa întrebările opționale necompletate.',
    questions: [
      { id: 'body', title: 'Ce tipuri de caroserie accepți?', type: 'multi', hint: 'Poți selecta mai multe; celelalte sunt excluse. Lasă necompletat dacă nu ai preferințe. Liftback-urile cu profil de sedan pot apărea și la sedan.', options: [['hatchback', 'Hatchback'], ['sedan', 'Sedan'], ['liftback', 'Liftback'], ['break', 'Break'], ['SUV', 'SUV'], ['monovolum', 'Monovolum'], ['coupe', 'Coupé']] },
      { id: 'transmission', title: 'Ce cutie de viteze preferi?', type: 'single', options: [['automată', 'Automată'], ['manuală', 'Manuală'], ['any', 'Fără preferință']] },
      { id: 'fuel', title: 'Ce motorizări accepți?', type: 'multi', hint: 'Lasă necompletat dacă ești deschis la orice. Benzina simplă este separată de mild hybrid. Un vehicul care combină GPL și mild hybrid apare la oricare dintre aceste două opțiuni.', options: [
        ['benzină', 'Benzină', 'Motor pe benzină fără sistem hibrid.'],
        ['diesel', 'Diesel', 'Motor alimentat cu motorină.'],
        ['GPL', 'GPL', 'Folosește GPL și benzină.'],
        ['mild hybrid', 'Mild hybrid', 'Motor termic asistat electric; nu se încarcă la priză.'],
        ['full hybrid', 'Full hybrid', 'Poate merge electric pe distanțe scurte; nu se încarcă la priză.'],
        ['plug-in hybrid', 'Plug-in hybrid', 'Are baterie mai mare, care se încarcă la priză; poate merge electric.'],
        ['electrică', 'Electrică', 'Funcționează pe baterie și necesită încărcare.']
      ] },
      { id: 'power', title: 'Cât de importante sunt puterea și accelerația?', type: 'single', options: [['low', 'Nu prea contează'], ['medium', 'Moderate'], ['high', 'Foarte importante']] },
      { id: 'comfort', title: 'Cât de importante sunt confortul și nivelul redus de zgomot?', type: 'single', options: [['low', 'Puțin'], ['medium', 'Moderat'], ['high', 'Foarte importante']] }
    ]
  },
  {
    title: 'Ce contează pentru tine?', description: 'Ultimele detalii înainte să explorăm variantele.',
    questions: [
      { id: 'safety', title: 'Cât de importantă este siguranța?', type: 'single', options: [['important', 'Importantă'], ['very', 'Foarte importantă'], ['priority', 'Prioritate principală']] },
      { id: 'safetyFeatures', title: 'Ce sisteme de siguranță îți dorești?', type: 'multi', hint: 'Sunt preferințe, nu filtre obligatorii. Arătăm ce am putut verifica pentru fiecare configurație.', options: [['aeb', 'Frânare automată de urgență'], ['blindspot', 'Monitorizare unghi mort'], ['lane', 'Prevenirea părăsirii benzii'], ['camera', 'Cameră marșarier'], ['adaptiveCruise', 'Pilot automat adaptiv'], ['crossTraffic', 'Alertă trafic transversal'], ['parkingSensors', 'Senzori de parcare'], ['driverMonitor', 'Monitorizare oboseală șofer'], ['trafficSigns', 'Recunoaștere indicatoare'], ['isofix', 'ISOFIX'], ['nightVision', 'Vedere pe timp de noapte']] },
      { id: 'reliability', title: 'Cât de importante sunt fiabilitatea și riscul redus de reparații?', type: 'single', options: [['medium', 'Moderat'], ['high', 'Foarte importante'], ['priority', 'Prioritate principală']] },
      { id: 'warranty', title: 'Cât de importantă este garanția?', type: 'single', options: [['low', 'Nu contează'], ['high', 'Contează'], ['priority', 'Este o prioritate']] },
      { id: 'warrantyMin', title: 'Ce durată de garanție preferi?', type: 'single', hint: 'Este o preferință, nu un filtru. Luăm în calcul și prelungiri condiționate sau contra cost, marcate separat; limita de kilometri poate încheia garanția mai devreme.', options: [['any', 'Fără preferință'], ['2', 'Cel puțin 2 ani'], ['5', 'Cel puțin 5 ani'], ['7', 'Cel puțin 7 ani']] },
      { id: 'features', title: 'Ce dotări sunt obligatorii?', type: 'multi', hint: 'Selectează doar ce este obligatoriu. Un rezultat potrivit trebuie să aibă toate dotările confirmate; informațiile lipsă sunt tratate ca neverificate, nu ca absente.', options: [['climate', 'Climatizare automată'], ['heated', 'Scaune față încălzite'], ['ventilated', 'Scaune față ventilate'], ['heatedWheel', 'Volan încălzit'], ['awd', 'Tracțiune integrală'], ['multimedia', 'Sistem multimedia'], ['camera360', 'Cameră 360°'], ['panoramic', 'Plafon panoramic'], ['wirelessCharge', 'Încărcare wireless telefon'], ['electricSeats', 'Scaune cu reglaj electric'], ['headUp', 'Afișaj head-up'], ['electricTailgate', 'Hayon electric'], ['towbar', 'Cârlig de remorcare']] }
    ]
  }
];

function visibleQuestions() {
  return groups[step].questions.filter(q => !q.when || q.when(answers));
}

function renderQuestion(q, index) {
  const saved = answers[q.id];
  const hint = q.hint ? `<p class="question-hint">${q.hint}</p>` : '';
  let input;
  if (q.type === 'number') {
    input = `<div class="number-wrap"><input id="${q.id}" name="${q.id}" aria-label="${q.title}" type="number" inputmode="numeric" min="${q.min}" max="${q.max}" step="1" placeholder="Introdu o valoare" ${saved !== undefined ? `value="${saved}"` : ''}><span>${q.unit}</span></div>`;
  } else {
    const type = q.type === 'multi' ? 'checkbox' : 'radio';
    input = `<div class="options">${q.options.map(([value, label, description]) => {
      const checked = Array.isArray(saved) ? saved.includes(value) : saved === value;
      return `<label class="option"><input type="${type}" name="${q.id}" value="${value}" ${checked ? 'checked' : ''}><span>${label}${description ? `<small>${description}</small>` : ''}</span></label>`;
    }).join('')}</div>`;
  }
  const usedNotice = q.id === 'condition' && (saved === 'used' || saved === 'both')
    ? '<p class="question-hint"><b>Pentru SH oferim repere, nu anunțuri.</b> Rezultatele vor estima intervale de preț și întreținere după buget, vechime, kilometraj și utilizare; nu reprezintă mașini disponibile sau configurații exacte.</p>' : '';
  return `<fieldset class="question" data-question="${q.id}"><legend><span class="question-number">${String(index + 1).padStart(2, '0')}</span><span>${q.title}${q.required ? ' <span class="required">*</span>' : ''}</span></legend>${hint}${input}${usedNotice}</fieldset>`;
}

function renderStep() {
  const group = groups[step];
  $('#step-label').textContent = `CÂTEVA LUCRURI DESPRE TINE · ${step + 1} / ${groups.length}`;
  $('#section-title').textContent = group.title;
  $('#section-description').textContent = group.description;
  $('#step-number').textContent = `0${step + 1}`;
  const progress = Math.round(((step + 1) / groups.length) * 100);
  $('#progress').style.width = `${progress}%`;
  $('.progress-track').setAttribute('aria-valuenow', progress);
  $('#questions').innerHTML = visibleQuestions().map(renderQuestion).join('');
  $('#next').innerHTML = step === groups.length - 1 ? 'Vezi recomandările <span aria-hidden="true">↗</span>' : 'Continuă <span aria-hidden="true">→</span>';
  $('#back').textContent = step === 0 ? '← La început' : '← Înapoi';
  $('#form-error').hidden = true;
  window.scrollTo(0, 0);
}

function saveStep(validate) {
  for (const q of visibleQuestions()) {
    const inputs = [...form.querySelectorAll(`[name="${q.id}"]`)];
    let value;
    if (q.type === 'number') {
      value = inputs[0].value === '' ? undefined : Number(inputs[0].value);
      if (validate && value !== undefined && (!Number.isInteger(value) || value < q.min || value > q.max)) {
        return showError(`„${q.title}” acceptă valori întregi între ${q.min} și ${q.max}.`, inputs[0]);
      }
    } else if (q.type === 'multi') {
      value = inputs.filter(input => input.checked).map(input => input.value);
    } else {
      value = inputs.find(input => input.checked)?.value;
    }
    if (validate && q.required && value === undefined) return showError(`Completează întrebarea: „${q.title}”`, inputs[0]);
    answers[q.id] = value;
  }
  return true;
}

function showError(message, input) {
  const error = $('#form-error');
  error.textContent = message;
  error.hidden = false;
  input.focus();
  return false;
}

function priceFor(car, now = new Date()) {
  return car.promo && now <= new Date(`${car.promo.until}T23:59:59`) ? car.promo.price : car.price;
}

function priceReferenceExpired(car, now = new Date()) {
  return car.referenceUntil && now > new Date(`${car.referenceUntil}T23:59:59`);
}

function rangeConflict(car) {
  if (car.category !== 'electrică' || !car.rangeWltp) return false;
  const frequentHighway = answers.driving === 'highway' && ['weekly', 'daily'].includes(answers.longTrips);
  return car.rangeWltp <= 250 && (answers.tripLength === 'over400' || frequentHighway);
}

function optionLabels(id, values) {
  const question = groups.flatMap(group => group.questions).find(item => item.id === id);
  return values.map(value => question.options.find(option => option[0] === value)?.[1] || value);
}

function warrantyFor(car, now = new Date()) {
  const warranty = warrantyPrograms[warrantyByCar[car.id]];
  return warranty?.until && now > new Date(`${warranty.until}T23:59:59`) ? warrantyPrograms[warranty.fallback] : warranty;
}

function warrantyFit(car, now = new Date()) {
  const years = Number(answers.warrantyMin);
  const warranty = warrantyFor(car, now);
  if (!years || !warranty) return 'unknown';
  if (warranty.years < years) return 'short';
  if (answers.annualKm && warranty.km && answers.annualKm * years > warranty.km) return 'kilometres';
  if (answers.annualKm && warranty.initialKm &&
      Math.min(warranty.initialYears, warranty.initialKm / answers.annualKm) + warranty.extensionYears < years) return 'kilometres';
  return 'meets';
}

function warrantyDetails(car) {
  const warranty = warrantyFor(car);
  if (!warranty) return 'Garanție: nu avem condițiile documentate pentru această configurație; verifică la dealer.';
  const fit = warrantyFit(car);
  const note = fit === 'kilometres'
    ? ' La kilometrajul anual indicat, limita de kilometri sau începerea anticipată a extensiei ar putea reduce acoperirea înaintea duratei preferate.'
    : fit === 'short' ? ' Durata maximă documentată este sub preferința ta.' : '';
  return `Garanție: ${warranty.text}${note} <a href="${warranty.source}" target="_blank" rel="noopener noreferrer">Sursa garanției ↗</a>`;
}

function carSpecifications(car) {
  return `<p><b>Motorizare:</b> ${car.engine} · <b>Putere:</b> ${car.power ? `${car.power} CP` : 'neconfirmată pentru această configurație'} · <b>Cutie:</b> ${car.transmission} · <b>Consum / autonomie:</b> ${car.consumption}.</p>`;
}

function carAssessment(car, isAlternative = false) {
  const benefits = {
    'sandero-tce-clima': 'Hatchback de clasă mică, ușor de manevrat în oraș; motor 1.0 TCe de 100 CP și consum mixt WLTP de 5,3–5,4 l/100 km. Rețeaua Dacia și disponibilitatea obișnuită a pieselor pot ajuta la service, dar nu garantează fiabilitatea sau un cost fix al reparațiilor.',
    'sandero-ecog-clima': 'Hatchback de clasă mică, cu benzină și GPL; GPL-ul poate reduce costul pe kilometru dacă alimentarea și reviziile sunt convenabile. Consumul WLTP este 6,8–7,2 l/100 km pe GPL sau 5,4–5,7 l/100 km pe benzină.',
    sandero: 'Hatchback de clasă mică, ușor de manevrat în oraș; motor 1.0 TCe de 100 CP și consum mixt WLTP de 5,3–5,4 l/100 km. Rețeaua Dacia și disponibilitatea obișnuită a pieselor pot ajuta la service, dar nu garantează fiabilitatea sau un cost fix al reparațiilor.',
    sportage: 'Climatizare automată și scaune față încălzite documentate pentru acest exemplar.',
    'sportage-petrol-awd': 'Tracțiune integrală și 180 CP, cu portbagaj indicat la 591 l.',
    'sportage-hev-awd': 'Full hybrid cu 239 CP și tracțiune integrală, fără încărcare la priză.',
    cherytiggo7: 'SUV automat de 147 CP, cu garanție mecanică documentată de până la 7 ani.',
    tucson: 'Motor de 150 CP și cutie automată; Hyundai indică 5 ani de garanție fără limită de kilometri pentru vehicule eligibile.',
    jaecoo7: 'Scaune încălzite, cameră 360° și hayon electric sunt documentate pentru Premium.',
    omoda5: 'SUV automat cu motor de 147 CP și preț de listă documentat.'
  };
  const tradeoffs = {
    sportage: 'Această versiune are tracțiune față, nu integrală.',
    'sportage-petrol-awd': 'Climatizarea automată și scaunele încălzite sunt listate ca opționale, fără confirmare că sunt incluse.',
    'sportage-hev-awd': 'Scaunele încălzite sunt listate într-un pachet opțional, fără confirmare că este inclus.',
    cherytiggo7: 'Această versiune are tracțiune față; echiparea și oferta actuală trebuie confirmate.',
    tucson: 'Versiunea este 2WD, iar prețul documentat a expirat.',
    jaecoo7: 'Tracțiunea integrală nu este confirmată pentru această configurație; verifică și oferta actuală.',
    omoda5: 'Portbagajul indicat este de 372 l; verifică dacă încape bagajul tău.'
  };
  const equipment = car.confirmedFeatures?.length ? optionLabels('features', car.confirmedFeatures).join(', ') : 'dotări insuficient documentate';
  const unmet = unconfirmedFeatures(car);
  const profileTradeoffs = [];
  if (isAlternative && unmet.length) profileTradeoffs.push(`dotări obligatorii neconfirmate: ${optionLabels('features', unmet).join(', ')}`);
  if (answers.power === 'high' && car.power < 150) profileTradeoffs.push(`are ${car.power} CP, sub pragul de 150 CP folosit în clasament pentru preferința de putere`);
  const unknownSafety = (answers.safetyFeatures || []).filter(feature => !(car.confirmedSafety || []).includes(feature));
  if (isAlternative && unknownSafety.length) profileTradeoffs.push(`sisteme de siguranță dorite neverificate: ${optionLabels('safetyFeatures', unknownSafety).join(', ')}`);
  const compromise = isAlternative
    ? profileTradeoffs.join('. ') || 'Nu avem suficiente date comparative pentru a numi un compromis specific.'
    : tradeoffs[car.id] || 'Nu avem suficiente date comparative pentru a numi un compromis specific.';
  return `<p><b>Punct bun:</b> ${benefits[car.id] || car.description}</p><p><b>Compromis / de verificat:</b> ${compromise}</p><p><b>Dotări și preț:</b> ${formatPrice(priceFor(car))} preț de referință; ${equipment}. Nu include costul total de utilizare sau opționalele neconfirmate.</p><p><b>Confort:</b> ${car.comfortEquipment || 'Nu avem suficiente dotări de confort documentate pentru comparație.'} Confortul real necesită un test-drive.</p><p><b>Fiabilitate:</b> nu avem date comparabile pentru această motorizare; garanția nu dovedește fiabilitatea. Verifică istoricul modelului și costurile de service.</p><p><b>Preț și disponibilitate:</b> ${car.caveat}</p>`;
}

function usedYearRange(car) {
  if (!car.years) return null;
  const currentYear = new Date().getFullYear();
  const firstYear = answers.age === undefined
    ? car.years[0]
    : Math.max(car.years[0], currentYear - Number(answers.age));
  const lastYear = Math.min(car.years[1], currentYear);
  return firstYear <= lastYear ? [firstYear, lastYear] : null;
}

function usedTargetAge(car) {
  const years = usedYearRange(car);
  if (years) return new Date().getFullYear() - (years[0] + years[1]) / 2;
  const referenceAge = car.priceReferenceAge || 7;
  if (answers.age === undefined) return referenceAge;
  return Math.max(1, Math.min(referenceAge, Number(answers.age) - 1));
}

function usedPriceRange(car) {
  const targetAge = usedTargetAge(car);
  const referenceAge = car.priceReferenceAge || 7;
  const ageFactor = Math.max(0.65, Math.min(1.45, 1 + (referenceAge - targetAge) * 0.045));
  const referenceMileage = car.priceReferenceMileage || 120000;
  const mileageFactor = answers.mileage === undefined
    ? 1
    : Math.max(0.88, Math.min(1.12, 1 + (referenceMileage - Number(answers.mileage)) / 100000 * 0.12));
  const factor = ageFactor * mileageFactor;
  return car.price.map(value => Math.round(value * factor / 500) * 500);
}

function usedMaintenanceRange(car) {
  const typicalAge = usedTargetAge(car);
  const referenceAge = car.maintenanceReferenceAge || car.priceReferenceAge || 7;
  const annualKm = answers.annualKm === undefined ? 15000 : Number(answers.annualKm);
  const mileageFactor = Math.max(0.7, Math.min(1.8, annualKm / 15000));
  const ageFactor = Math.max(0.85, Math.min(1.3, 1 + (typicalAge - referenceAge) * 0.025));
  return car.maintenance.map(value => Math.round(value * mileageFactor * ageFactor / 100) * 100);
}

const usedAwdModels = ['Dacia Duster', 'Toyota RAV4', 'Hyundai Tucson', 'Kia Sportage', 'Mazda CX-5', 'Nissan Qashqai', 'Ford Kuga', 'Suzuki Vitara', 'BMW Seria 3', 'Volvo XC40'];
const usedAutomaticOnly = ['Volvo XC40'];

function usedCarRecommendations() {
  if (Number(answers.age) === 0) return [];
  return usedCars.map(entry => {
    const car = {
      ...entry,
      awd: Boolean(entry.awd || usedAwdModels.includes(entry.name)),
      gearboxes: usedAutomaticOnly.includes(entry.name) ? ['automată'] : ['manuală', 'automată']
    };
    if (car.years && !usedYearRange(car)) return null;
    if (answers.body?.length && !answers.body.some(type => car.body.includes(type))) return null;
    if (answers.fuel?.length && !answers.fuel.some(type => car.fuels.includes(type))) return null;
    if (answers.passengers && Number(answers.passengers) > car.seats) return null;
    if (answers.parking === 'small' && car.size !== 'mică') return null;
    if (answers.transmission && answers.transmission !== 'any' && !car.gearboxes.includes(answers.transmission)) return null;
    if (answers.features?.includes('awd') && !car.awd) return null;
    const requiredEquipment = (answers.features || []).filter(feature => feature !== 'awd');
    if (requiredEquipment.some(feature => car.featureSupport?.[feature] === 'not-offered')) return null;
    const price = usedPriceRange(car);
    if (price[0] > Number(answers.budget)) return null;
    let score = 0;
    const reasons = [];
    if (answers.body?.some(type => car.body.includes(type))) {
      score += 4;
      reasons.push(`Caroserie acceptată: ${car.body.join(', ')}.`);
    }
    if (answers.fuel?.length) {
      score += 2;
      reasons.push(`Are motorizări de căutat din categoria: ${answers.fuel.filter(type => car.fuels.includes(type)).join(', ')}.`);
    }
    if (answers.transmission && answers.transmission !== 'any') {
      score += 1;
      reasons.push(`Există variante SH cu cutie ${answers.transmission}; verifică exact exemplarul și costul transmisiei.`);
    }
    if (answers.features?.includes('awd')) {
      score += 1;
      reasons.push('Există versiuni cu tracțiune integrală, dar intervalul afișat nu garantează că un exemplar AWD intră în buget.');
    }
    const supportedEquipment = requiredEquipment.filter(feature => car.featureSupport?.[feature] === 'some-trims');
    const unverifiedEquipment = requiredEquipment.filter(feature => car.featureSupport?.[feature] !== 'some-trims');
    if (supportedEquipment.length) {
      score += Math.min(supportedEquipment.length * 5, 10);
      reasons.push(`Unele echipări ale modelului pot avea ${optionLabels('features', supportedEquipment).join(', ')}; confirmă anul, nivelul de echipare și prezența lor pe exemplarul concret.`);
    }
    if (unverifiedEquipment.length) {
      score -= Math.min(unverifiedEquipment.length * 2, 4);
      reasons.push(`Ghidul nu confirmă la nivel de model ${optionLabels('features', unverifiedEquipment).join(', ')}; nu presupune că dotările sunt prezente.`);
    }
    if (answers.parking === 'small' && car.size === 'mică') score += 2;
    if (Number(answers.passengers) >= 5 && car.seats >= Number(answers.passengers)) score += 1;
    if (price[1] <= Number(answers.budget)) {
      score += 1;
      reasons.push('Intervalul orientativ se încadrează în bugetul declarat.');
    } else {
      reasons.push('Doar partea inferioară a intervalului estimativ se încadrează în buget; va conta mult anul, kilometrajul și starea.');
    }
    const maintenance = usedMaintenanceRange(car);
    if (answers.maintenance !== undefined) {
      if (maintenance[1] <= Number(answers.maintenance)) {
        score += 3;
        reasons.push('Estimarea anuală de întreținere se încadrează în plafonul declarat.');
      } else if (maintenance[0] <= Number(answers.maintenance)) {
        score += 1;
        reasons.push('Plafonul de întreținere acoperă doar limita inferioară a estimării.');
      } else {
        score -= 2;
        reasons.push('Estimarea anuală de întreținere depășește plafonul declarat.');
      }
    }
    const cityUse = answers.driving === 'city' || answers.tripLength === 'short' || answers.tripLength === 'medium';
    const longUse = answers.driving === 'highway' || ['over400', '300to400', '150to300'].includes(answers.tripLength) || ['weekly', 'daily'].includes(answers.longTrips);
    if (cityUse && car.fuels.includes('full hybrid')) {
      score += 2;
      reasons.push('Versiunile full hybrid pot fi potrivite pentru trafic urban, fără încărcare la priză.');
    } else if (cityUse && car.size === 'mică') {
      score += 1;
      reasons.push('Dimensiunile de clasă mică pot ajuta în oraș; verifică parcarea și vizibilitatea.');
    }
    if (longUse && car.size !== 'mică') {
      score += 1;
      reasons.push('Clasa medie/mare poate fi mai potrivită pentru drumuri lungi; verifică scaunele și zgomotul la test-drive.');
    }
    if (answers.power === 'high' && car.powerRange?.[1] >= 150) {
      score += 2;
      reasons.push(`Există motorizări ale modelului de până la ${car.powerRange[1]} CP; verifică exact motorul și puterea din acte.`);
    }
    if (answers.comfort === 'high' && (car.comfortPotential || car.size === 'mare')) {
      score += 2;
      reasons.push('Clasa medie/mare sau echipările superioare pot oferi mai mult confort; verifică scaunele și dotările exemplarului.');
    }
    if (answers.reliability === 'high' || answers.reliability === 'priority') {
      score += car.maintenance[1] <= 5000 ? 2 : 0;
      reasons.push('Punem în față un cost estimativ de întreținere mai moderat, nu o garanție de fiabilitate.');
    }
    if (answers.runningCost === 'high' && car.maintenance[1] > 6500) score -= 2;
    return { ...car, score, reasons, price, maintenance };
  }).filter(Boolean).sort((a, b) => b.score - a.score || a.maintenance[1] - b.maintenance[1] || a.name.localeCompare(b.name, 'ro')).slice(0, 8);
}

function usedCarCard(car) {
  const age = answers.age === undefined ? 'fără limită de vechime indicată' : `maximum ${answers.age} ani`;
  const mileage = answers.mileage === undefined ? 'fără plafon de kilometraj indicat' : `maximum ${new Intl.NumberFormat('ro-RO').format(answers.mileage)} km`;
  const years = usedYearRange(car);
  const yearText = years ? ` · ani model: ${years[0]}–${years[1]}` : '';
  const requestedFeatures = (answers.features || []).filter(feature => feature !== 'awd');
  const requestedSafety = answers.safetyFeatures || [];
  const equipmentCaveat = requestedFeatures.length || requestedSafety.length || answers.power === 'high'
    ? `<p><b>Dotări și putere:</b> ${requestedFeatures.length ? `verifică pe fiecare exemplar: ${optionLabels('features', requestedFeatures).join(', ')}. ` : ''}${requestedSafety.length ? `Sistemele de siguranță dorite (${optionLabels('safetyFeatures', requestedSafety).join(', ')}) depind de an și echipare. ` : ''}${answers.power === 'high' ? 'Puterea exactă depinde de motor și echipare.' : ''}Ghidul nu garantează dotări sau motorizări pe o mașină anume.</p>`
    : '';
  const maintenanceFit = answers.maintenance === undefined
    ? 'Nu ai indicat un plafon anual pentru întreținere.'
    : answers.maintenance >= car.maintenance[1]
      ? 'Intervalul estimativ se încadrează în plafonul anual declarat.'
      : answers.maintenance >= car.maintenance[0]
        ? 'Plafonul declarat acoperă limita inferioară, dar poate fi depășit într-un an cu reparații.'
        : 'Plafonul declarat este sub estimarea orientativă; poate fi prea strâns pentru acest model.';
  return `<article class="alternative-card used-card" data-used-model="${car.name}">
    <h3>${car.name}${car.generation ? ` · ${car.generation}` : ''}</h3>
    <p><b>Interval orientativ de achiziție:</b> ${formatPrice(car.price[0])}–${formatPrice(car.price[1])} · pentru un exemplar SH, ajustat după vechimea și kilometrajul acceptate. Nu este ofertă și nu indică mașini aflate la vânzare.</p>
    <p><b>Vechime și rulaj urmărite:</b> ${age}${yearText}; ${mileage}. ${!car.years && answers.age !== undefined ? 'Acest ghid nu are o generație cu ani model confirmați; verifică anul exemplarului separat.' : ''}Cu cât restricțiile sunt mai stricte, cu atât poate scădea numărul de exemplare potrivite sau crește prețul.</p>
    <p><b>Motorizări de căutat:</b> ${car.engines}</p>
    <p><b>Întreținere și reparații, estimativ:</b> ${new Intl.NumberFormat('ro-RO').format(car.maintenance[0])}–${new Intl.NumberFormat('ro-RO').format(car.maintenance[1])} RON/an la circa ${new Intl.NumberFormat('ro-RO').format(answers.annualKm || 15000)} km/an. ${maintenanceFit}</p>
    <p><b>La ce să fii atent:</b> ${car.watch}</p>
    ${equipmentCaveat}
    <p><b>De ce se potrivește:</b> ${car.reasons.join(' ')}</p>
  </article>`;
}

function usedResultsContent(recommendations) {
  if (!recommendations.length) {
    return `<div class="empty-state"><span class="empty-icon">↗</span><h2>Nu am găsit repere SH în limitele indicate.</h2><p>Acestea sunt recomandări orientative de modele, nu anunțuri disponibile. Încearcă să mărești bugetul ori să relaxezi vechimea, kilometrajul, caroseria sau motorizarea. Nu vom inventa o configurație sau un preț exact.</p></div>`;
  }
  const fitChecks = [];
  if (answers.safety === 'very' || answers.safety === 'priority') {
    fitChecks.push('Siguranța nu este folosită la clasare fără date comparabile; verifică generația și anul exact, echiparea de siguranță și istoricul VIN.');
  }
  if (Number(answers.children) > 0) {
    fitChecks.push('Pentru scaunele de copii, testează montarea fizică în exemplarul ales; numărul de locuri nu confirmă compatibilitatea sau spațiul.');
  }
  if (answers.luggage?.length || answers.animals === 'often') {
    fitChecks.push(`Pentru bagaje${answers.animals === 'often' ? ' și transportul animalelor' : ''}, verifică volumul și forma portbagajului și probează obiectele reale; ghidul nu are măsurători comparabile pentru fiecare model.`);
  }
  return `<section class="alternatives used-recommendations"><span class="eyebrow">SECOND-HAND · MODELE DE CĂUTAT</span><h2>Repere potrivite profilului tău (${recommendations.length})</h2><p>Ordinea folosește bugetul, vechimea, kilometrajul, caroseria, motorizarea, utilizarea și rezerva de întreținere. Reperele de preț diferă după generație: modelele fără ani indicați pornesc de la circa 7 ani și 120.000 km, iar generațiile 2010–2016 de la circa 13 ani și 200.000 km. Generațiile cu ani expliciți sunt limitate la anii care respectă vechimea aleasă; ghidurile fără ani exacți rămân estimări la nivel de model. Prețurile sunt repere largi, ajustate orientativ, nu provin din monitorizarea anunțurilor live și nu garantează disponibilitatea. Costul anual include revizia uzuală, consumabile și o rezervă modestă pentru reparații; exclude combustibilul, RCA, ITP, impozitul și defecțiunile majore. Estimarea pornește de la aproximativ 15.000 km/an, service independent și un exemplar în stare normală. Pentru fiecare exemplar: verificare independentă, diagnoză, istoric și inspecție după VIN.</p>${fitChecks.length ? `<div class="notice"><b>Verificări importante pentru profilul tău:</b><ul>${fitChecks.map(check => `<li>${check}</li>`).join('')}</ul></div>` : ''}${recommendations.map(usedCarCard).join('')}</section>`;
}

function rankCar(car) {
  let score = 0;
  const reasons = [];
  const add = (points, text) => { score += points; reasons.push(text); };
  const bodyTypes = car.bodyTypes || [car.body];
  if (answers.body?.some(type => bodyTypes.includes(type))) reasons.push(`Caroserie: ${car.body}${car.bodyTypes?.includes('sedan') && car.body !== 'sedan' ? ' cu profil de sedan' : ''}.`);
  if (answers.parking === 'small' && car.size === 'mică') add(3, 'Este o configurație de clasă mică; verifică dimensiunile exacte ale parcării.');
  if (answers.driving === 'city' && (car.id === 'spring' || car.id === 'yaris')) add(2, 'Configurație compactă de luat în calcul pentru oraș.');
  const longDistance = answers.driving === 'highway' || ['verylong', '150to300', '300to400', 'over400'].includes(answers.tripLength) || answers.longTrips === 'weekly' || answers.longTrips === 'daily';
  if (longDistance && ['diesel', 'benzină', 'GPL', 'mild hybrid', 'full hybrid'].includes(car.category)) add(2, 'Nu necesită încărcare la priză pentru drumurile tale lungi.');
  if (longDistance && car.category === 'electrică' && car.rangeWltp && car.rangeWltp <= 250) {
    score -= 5;
    reasons.push(`Autonomia WLTP de până la ${car.rangeWltp} km este limitată pentru drumuri lungi; la viteze de autostradă poate fi mai mică.`);
  }
  if (longDistance && car.category === 'electrică' && car.rangeWltp >= 400) add(3, `Are până la ${car.rangeWltp} km autonomie WLTP; la autostradă autonomia reală poate fi mai mică.`);
  if (longDistance && answers.chargingStops === 'few' && car.category === 'electrică' && car.rangeWltp >= 400) add(1, 'Autonomia WLTP mai mare este un avantaj pentru preferința ta de a opri mai rar, dar nu garantează traseul fără opriri.');
  if (answers.tripLength === 'short' && car.category === 'diesel') { score -= 2; reasons.push('Drumurile foarte scurte sunt un compromis pentru această motorizare diesel.'); }
  if (answers.power === 'high' && car.power >= 150) add(2, `Are ${car.power} CP; performanța depinde și de masa mașinii.`);
  if (answers.comfort === 'high' && car.comfortEquipment) add(3, `Pentru confort: ${car.comfortEquipment} Aceasta nu înlocuiește un test de confort.`);
  const safetyMatches = (answers.safetyFeatures || []).filter(feature => (car.confirmedSafety || []).includes(feature));
  if (safetyMatches.length) add(Math.min(safetyMatches.length, 3) * (answers.safety === 'priority' ? 2 : 1), `Sisteme dorite documentate: ${optionLabels('safetyFeatures', safetyMatches).join(', ')}. Prezența lor nu înlocuiește evaluarea siguranței.`);
  if (['unpaved', 'difficult'].includes(answers.road) && (car.confirmedFeatures || []).includes('awd')) add(1, 'Are tracțiune integrală documentată; verifică și garda la sol și anvelopele pentru traseele tale.');
  if ((answers.luggage || []).some(item => ['stroller', 'sports', 'tools', 'bulky'].includes(item)) && car.bootLitres >= 450) add(1, `Portbagaj documentat: ${car.bootLitres} l. Verifică dacă bagajele tale încap efectiv.`);
  if (['sometimes', 'often'].includes(answers.tow) && car.towCapacity) add(1, `Capacitate de remorcare indicată: până la ${car.towCapacity} kg; verifică masa remorcii, omologarea și costul cârligului.`);
  if (warrantyFit(car) === 'meets') add(answers.warranty === 'priority' ? 6 : 4, `Garanție sau extensie documentată până la ${warrantyFor(car).years} ani; verifică limita de kilometri, condițiile și eventualul cost.`);
  else if (!Number(answers.warrantyMin) && ['high', 'priority'].includes(answers.warranty) && warrantyFor(car)?.years >= 7) add(1, `Garanție sau extensie documentată până la ${warrantyFor(car).years} ani; verifică limitele și condițiile.`);
  if (car.category === 'electrică' && Array.isArray(answers.charging)) {
    if (answers.charging.includes('home') || answers.charging.includes('work')) add(2, 'Ai indicat acces la încărcare acasă sau la serviciu.');
    else if (answers.charging.includes('public')) { score -= answers.chargingStops === 'accept' ? 1 : 3; reasons.push('Te bazezi pe încărcare publică; verifică stațiile disponibile pe traseele tale.'); }
  }
  if (car.category === 'plug-in hybrid' && answers.charging?.includes('none')) { score -= 4; reasons.push('Fără acces la încărcare, beneficiul deplasărilor electrice este limitat.'); }
  if (!reasons.length) reasons.push('Respectă filtrele aplicate, dar nu avem suficiente date pentru o potrivire mai detaliată.');
  return { ...car, score, reasons };
}

function matchesCore(car, now = new Date()) {
  if (priceReferenceExpired(car, now)) return false;
  if (priceFor(car, now) > answers.budget) return false;
  if (answers.body?.length && !answers.body.some(type => (car.bodyTypes || [car.body]).includes(type))) return false;
  if (answers.parking === 'small' && car.size !== 'mică') return false;
  if (answers.transmission && answers.transmission !== 'any' && car.transmission !== answers.transmission) return false;
  if (answers.fuel?.length && !answers.fuel.some(fuel => (car.fuelTypes || [car.category]).includes(fuel))) return false;
  if (answers.passengers && Number(answers.passengers) > car.seats) return false;
  if (car.category === 'electrică' && answers.charging?.includes('none')) return false;
  if (rangeConflict(car)) return false;
  return true;
}

function unconfirmedFeatures(car) {
  return (answers.features || []).filter(feature => !(car.confirmedFeatures || []).includes(feature));
}

function matches(car) {
  return matchesCore(car) && unconfirmedFeatures(car).length === 0;
}

function formatPrice(price) {
  return new Intl.NumberFormat('ro-RO', { minimumFractionDigits: Number.isInteger(price) ? 0 : 2, maximumFractionDigits: 2 }).format(price) + ' €';
}

function profileNotes() {
  const notes = [];
  const label = id => optionLabels(id, [answers[id]])[0].toLowerCase();
  if (answers.condition !== 'new' && (answers.age !== undefined || answers.mileage !== undefined)) {
    const limits = [];
    if (answers.age !== undefined) limits.push(`maximum ${answers.age} ani`);
    if (answers.mileage !== undefined) limits.push(`maximum ${answers.mileage} km`);
    notes.push(`Pentru SH aplicăm ${limits.join(' și ')} la intervale orientative de modele, nu la anunțuri sau exemplare verificate.`);
  }
  if (answers.maintenance !== undefined) notes.push(answers.condition === 'new'
    ? `Bugetul de întreținere de ${answers.maintenance} RON/an nu poate fi comparat responsabil pentru mașinile noi: lipsesc devize comparabile.`
    : `Bugetul de întreținere de ${answers.maintenance} RON/an este comparat orientativ cu intervalele SH; nu este deviz și nu acoperă o defecțiune majoră.`);
  if (answers.runningCost) notes.push(`Costul total de utilizare: ${label('runningCost')}. Nu îl putem compara complet; estimările de combustibil disponibile nu includ întreținerea, asigurarea sau taxele.`);
  if (answers.annualKm) notes.push(`Pentru ${answers.annualKm} km/an poți calcula costul estimat al combustibilului acolo unde există consum WLTP documentat.`);
  if (answers.driving) notes.push(`Utilizare declarată: ${label('driving')}. Clasamentul ține cont doar de regulile explicate la fiecare mașină, nu de un consum real măsurat pe traseul tău.`);
  if (answers.tripLength) notes.push(`Drumul obișnuit: ${label('tripLength')}. Autonomia și compatibilitatea cu drumurile lungi sunt evaluate conservator doar unde există date.`);
  if (answers.longTrips) notes.push(`Drumuri lungi: ${label('longTrips')}. Frecvența mare influențează regulile pentru autonomie; verifică traseele și opririle.`);
  if (answers.road && answers.road !== 'paved') notes.push('Pentru drumurile neasfaltate sau dificile punctăm doar tracțiunea integrală documentată; verifică separat garda la sol și anvelopele.');
  if (answers.tow && answers.tow !== 'no') notes.push('Pentru remorcare verifică masa remorcii, capacitatea omologată și cârligul; datele lipsă nu înseamnă că mașina nu poate tracta.');
  if (answers.home) notes.push(`Locuință: ${label('home')}. Nu presupunem automat că poți încărca acasă; contează răspunsul separat despre accesul real la încărcare.`);
  if (answers.charging?.includes('unknown') || !answers.charging?.length) notes.push('Accesul la încărcare nu este clar: electricele rămân eligibile, dar verifică posibilitățile înainte de cumpărare.');
  if (answers.chargingStops) notes.push(`Opriri la încărcare: ${label('chargingStops')}. Preferința influențează punctajul electricelor pentru drumuri lungi și încărcare publică, când există date relevante.`);
  if (answers.children && answers.children !== '0') notes.push(`Scaune de copii: ${label('children')}. Nu avem măsurători comparabile; testează montarea efectivă și prinderile în fiecare configurație.`);
  if (answers.luggage?.length) notes.push(`Bagaje: ${optionLabels('luggage', answers.luggage).join(', ')}. Pentru bagaje voluminoase acordăm un punct portbagajelor documentate de cel puțin 450 l; volumul singur nu garantează că obiectele încap.`);
  if (answers.animals && answers.animals !== 'no') notes.push('Pentru transportul animalelor verifică spațiul, accesul și un sistem de fixare potrivit; nu avem date comparabile pentru acest criteriu.');
  if (answers.parking === 'small') notes.push('Sunt afișate doar mașini catalogate ca mici; verifică dimensiunile exacte și raza de bracaj înainte de achiziție.');
  if (answers.power === 'high') notes.push('Pentru putere mare punctăm configurațiile documentate cu cel puțin 150 CP; caii putere singuri nu descriu accelerația.');
  if (answers.reliability) notes.push(`Fiabilitate: ${label('reliability')}. Nu avem date comparabile pe motorizare și configurație, deci nu o punctăm; verifică istoricul și costul reparațiilor.`);
  if (Number(answers.warrantyMin)) notes.push(`Preferi cel puțin ${answers.warrantyMin} ani de garanție: punctăm opțiunile documentate, inclusiv extensiile condiționate sau contra cost, fără a elimina celelalte mașini. La kilometrajul anual indicat, limita de kilometri poate reduce durata efectivă; verifică acoperirea și prețul extensiei.`);
  else if (answers.warranty && answers.warranty !== 'low') notes.push('Fără un prag ales, acordăm un punct opțiunilor documentate de cel puțin 7 ani, inclusiv extensii condiționate. Verifică limitele și costurile.');
  return notes;
}

function carCard(car, featured) {
  const calculator = car.energyRate && answers.annualKm ? `<div class="energy-calculator"><label for="price-${car.id}">Estimare combustibil: prețul tău (RON / ${car.energyUnit})</label><div class="number-wrap"><input id="price-${car.id}" data-energy-rate="${car.energyRate}" type="number" inputmode="decimal" min="0.01" max="1000" step="any" placeholder="Preț per litru"><span>RON</span></div><p class="energy-output" aria-live="polite">Introdu un preț pentru a estima combustibilul la ${answers.annualKm} km/an.</p></div>` : '';
  const promo = car.promo && priceFor(car) !== car.price;
  const price = promo ? `${formatPrice(priceFor(car))} promoțional · listă ${formatPrice(car.price)}` : formatPrice(car.price);
  const safetyRequested = answers.safetyFeatures || [];
  const confirmedSafety = safetyRequested.filter(feature => (car.confirmedSafety || []).includes(feature));
  const unknownSafety = safetyRequested.filter(feature => !(car.confirmedSafety || []).includes(feature));
  return `<article class="car-card ${featured ? 'featured' : ''}">
    <div class="card-top"><span class="car-tag">${featured ? '✳ POTRIVIRE PARȚIALĂ' : car.category.toUpperCase()}</span><span class="card-arrow">↗</span></div>
    <h3>${car.name}</h3><p class="car-version">${car.version}</p>
    <p class="car-description">${car.description}</p>
    <div class="spec-grid"><div><small>MOTORIZARE</small><b>${car.engine}</b></div><div><small>PUTERE</small><b>${car.power ? `${car.power} CP` : 'Neconfirmată'}</b></div><div><small>CUTIE</small><b>${car.transmission}</b></div><div><small>PREȚ DE REFERINȚĂ</small><b>${price}</b></div><div><small>CONSUM / AUTONOMIE</small><b>${car.consumption}</b></div></div>
    <div class="why"><b>De ce apare aici</b><ul>${car.reasons.map(reason => `<li>${reason}</li>`).join('')}</ul></div>
    ${car.confirmedFeatures?.length ? `<p class="detail"><b>Dotări documentate:</b> ${optionLabels('features', car.confirmedFeatures).join(', ')}.</p>` : ''}
    ${confirmedSafety.length ? `<p class="detail"><b>Sisteme dorite documentate:</b> ${optionLabels('safetyFeatures', confirmedSafety).join(', ')}.</p>` : ''}
    ${unknownSafety.length ? `<p class="detail caveat"><b>Sisteme dorite neverificate:</b> ${optionLabels('safetyFeatures', unknownSafety).join(', ')}. Neverificat nu înseamnă absent.</p>` : ''}
    <div class="detail">${carAssessment(car)}<p>${warrantyDetails(car)}</p></div>
    <p class="detail"><b>Configurație:</b> ${car.details}</p>${car.safetyHistory ? `<p class="detail"><b>Siguranță, test istoric:</b> ${car.safetyHistory} <a href="${car.safetySource}" target="_blank" rel="noopener noreferrer">Euro NCAP ↗</a></p>` : ''}${calculator}
    <a class="source-link" href="${car.source}" target="_blank" rel="noopener noreferrer">${car.sourceName} <span>↗</span></a>
    ${car.extraSource ? `<br><a class="source-link" href="${car.extraSource}" target="_blank" rel="noopener noreferrer">${car.extraSourceName} <span>↗</span></a>` : ''}
    ${car.equipmentSource ? `<br><a class="source-link" href="${car.equipmentSource}" target="_blank" rel="noopener noreferrer">Ofertă Volvo · dotări <span>↗</span></a>` : ''}
  </article>`;
}

function renderResults() {
  const isUsed = answers.condition === 'used';
  const usedRecommendations = answers.condition === 'new' ? [] : usedCarRecommendations();
  const sortByFit = (a, b) => b.score - a.score || a.name.localeCompare(b.name, 'ro');
  const ranked = isUsed ? [] : cars.filter(matches).map(rankCar).sort(sortByFit);
  const alternatives = isUsed ? [] : cars.filter(car => matchesCore(car) && unconfirmedFeatures(car).length).map(rankCar).sort(sortByFit);
  const relaxations = ranked.length ? [] : alternatives.filter(car => {
    const missing = unconfirmedFeatures(car);
    return missing.length === 1 && (car.missingFeatures || []).includes(missing[0]);
  });
  const expired = isUsed ? [] : cars.filter(car => priceReferenceExpired(car));
  const countText = isUsed
    ? `${usedRecommendations.length} ${usedRecommendations.length === 1 ? 'reper SH' : 'repere SH'} orientative.`
    : answers.condition === 'both'
      ? `${ranked.length} configurații noi și ${usedRecommendations.length} repere SH orientative.`
      : `${ranked.length} ${ranked.length === 1 ? 'configurație găsită' : 'configurații găsite'} în catalogul nostru.`;
  let content = '';
  if (isUsed) {
    content = usedResultsContent(usedRecommendations);
  } else if (!ranked.length) {
    content = `<div class="empty-state"><span class="empty-icon">↗</span><h2>Nicio configurație nu trece filtrele.</h2><p>Catalogul este limitat. Verifică bugetul, caroseria, restricțiile de parcare, numărul de pasageri, cutia, motorizările, încărcarea și dotările obligatorii. O dotare neverificată nu înseamnă neapărat că lipsește.</p></div>`;
  } else {
    const categories = ['electrică', 'mild hybrid', 'full hybrid', 'diesel', 'benzină', 'GPL', 'plug-in hybrid'];
    const available = categories.map(category => {
      const car = ranked.find(item => (item.fuelTypes || [item.category]).includes(category));
      return car ? `<a href="#car-${car.id}">${category} <span>↗</span></a>` : `<span class="unavailable">${category} · indisponibilă</span>`;
    }).join('');
    content = `<div class="result-summary"><div><span class="eyebrow">OPȚIUNILE TALE</span><h2>Un punct bun<br><em>de pornire.</em></h2></div><p>Comparăm doar configurațiile documentate în catalog, nu întreaga piață. Clasamentul este parțial: nu stabilește care mașină este cea mai sigură sau confortabilă. La egalitate folosim ordinea alfabetică.</p></div>
      <div class="category-links">${available}</div>
      <div class="cards">${ranked.map((car, index) => `<div id="car-${car.id}">${carCard(car, index === 0 && car.score > 0 && (ranked.length === 1 || car.score > ranked[1].score))}</div>`).join('')}</div>`;
  }
  const relaxationContent = relaxations.length ? `<section class="alternatives"><span class="eyebrow">DOAR DACĂ SCHIMBI O CERINȚĂ</span><h2>Ce ai putea reconsidera</h2><p>Aceste configurații respectă celelalte filtre și au confirmate celelalte dotări obligatorii, dar nu sunt potriviri complete. Nu modificăm răspunsurile tale.</p>${relaxations.map(car => `<article class="alternative-card"><h3>${car.name} · ${car.version}</h3><p>Dacă renunți la <b>${optionLabels('features', unconfirmedFeatures(car))[0]}</b>: ${formatPrice(priceFor(car))}${car.promo && priceFor(car) !== car.price ? ` promoțional (listă ${formatPrice(car.price)}; condiții și stoc limitat)` : ''}.</p><p>Dotarea respectivă lipsește din această configurație. ${car.caveat}</p><a href="${car.source}" target="_blank" rel="noopener noreferrer">Verifică sursa ↗</a></article>`).join('')}</section>` : '';
  const alternativeContent = alternatives.length ? `<section class="alternatives"><span class="eyebrow">NU SUNT POTRIVIRI CONFIRMATE</span><h2>Variante de verificat (${alternatives.length})</h2><p>Aceste versiuni trec filtrele de bază aplicabile profilului tău, dar nu sunt recomandări complete deoarece cel puțin o dotare obligatorie lipsește sau nu este confirmată. În fiecare fișă indicăm exact ce ai cerut și ce știm despre acea dotare.</p>${alternatives.map(car => {
    const missing = unconfirmedFeatures(car).filter(feature => (car.missingFeatures || []).includes(feature));
    const unknown = unconfirmedFeatures(car).filter(feature => !(car.missingFeatures || []).includes(feature));
    const required = answers.features || [];
    const reason = [
      missing.length ? `lipsesc în această configurație: ${optionLabels('features', missing).join(', ')}` : '',
      unknown.length ? `nu sunt confirmate în sursele consultate: ${optionLabels('features', unknown).join(', ')}` : ''
    ].filter(Boolean).join('; ');
    return `<article class="alternative-card" data-car-id="${car.id}"><h3>${car.name} · ${car.version}</h3>${required.length ? `<p><b>Ai cerut obligatoriu:</b> ${optionLabels('features', required).join(', ')}.</p>` : ''}<p><b>De ce nu a fost recomandată:</b> ${reason}. O dotare neconfirmată nu înseamnă automat că lipsește, dar nu o putem promite pentru această versiune.</p><p>Preț de referință: ${formatPrice(priceFor(car))}${car.promo && priceFor(car) !== car.price ? ` promoțional (listă ${formatPrice(car.price)}; condiții și stoc limitat)` : ''}.</p>${carSpecifications(car)}<p>${warrantyDetails(car)}</p>${carAssessment(car, true)}<a href="${car.source}" target="_blank" rel="noopener noreferrer">Sursa configurației ↗</a>${car.extraSource ? ` · <a href="${car.extraSource}" target="_blank" rel="noopener noreferrer">${car.extraSourceName} ↗</a>` : ''}</article>`;
  }).join('')}</section>` : '';
  results.innerHTML = `<div class="results-heading"><div><span class="eyebrow"><span class="spark">✳</span> PROFILUL TĂU ESTE GATA</span><h1>Hai să vedem<br><em>ce ți se potrivește.</em></h1><p>${countText}</p></div><button class="button button-outline" id="edit-answers" type="button">← Modifică răspunsurile</button></div>
    ${answers.condition === 'both' ? '<div class="notice"><b>Second-hand:</b> mai jos găsești repere de modele și intervale estimative, nu linkuri către anunțuri sau configurații disponibile. Prețul și starea fiecărui exemplar se verifică separat.</div>' : ''}
    ${!isUsed && answers.charging?.includes('none') ? '<div class="notice"><b>Încărcare:</b> ai indicat că nu ai acces practic la încărcare, așa că am exclus mașinile complet electrice. Hibridele fără încărcare la priză rămân eligibile.</div>' : ''}
    ${!isUsed && (answers.tripLength === 'over400' || (answers.driving === 'highway' && ['weekly', 'daily'].includes(answers.longTrips))) ? '<div class="notice"><b>Drumuri lungi:</b> pentru acest profil nu recomandăm electricele cu autonomie WLTP de cel mult 250 km, chiar dacă pot face traseul cu opriri. Autonomiile WLTP mai mari nu garantează parcurgerea fără încărcare.</div>' : ''}
    ${!isUsed && (answers.safety === 'very' || answers.safety === 'priority') ? '<div class="notice"><b>Siguranța este importantă pentru tine:</b> nu avem teste comparabile pentru toate configurațiile actuale, așa că nu o putem include corect în clasament. Ordinea de mai jos nu identifică cea mai sigură mașină.</div>' : ''}
    ${!isUsed && answers.comfort === 'high' ? '<div class="notice"><b>Confortul este important pentru tine:</b> folosim doar câteva dotări documentate, nu măsurători comparabile ale confortului sau zgomotului. Confirmă-le și fă un test-drive.</div>' : ''}
    ${profileNotes().length ? `<div class="notice"><b>Ce înseamnă răspunsurile tale:</b><ul>${profileNotes().map(note => `<li>${note}</li>`).join('')}</ul></div>` : ''}
    ${isUsed
      ? '<div class="notice"><b>Important:</b> acestea sunt estimări de modele SH, nu anunțuri, mașini disponibile sau configurații verificate. Prețurile și costurile de întreținere sunt intervale orientative; starea exemplarului poate schimba semnificativ costul.</div>'
      : '<div class="notice"><b>Important:</b> catalogul de mașini noi este limitat, cu prețuri consultate în decembrie 2026, nu oferte live. Dotările obligatorii sunt filtrate numai unde avem documentare; confirmă configurația, prețul, promoțiile, disponibilitatea și garanția la dealer.</div>'}
    ${expired.length ? `<div class="notice"><b>Prețuri expirate:</b> ${expired.map(car => `<a href="${car.source}" target="_blank" rel="noopener noreferrer">${car.name} · ${car.version}</a>`).join(', ')} nu sunt comparate cu bugetul deoarece nu avem un preț de listă verificat după expirarea ofertei. Cere un preț actual la dealer.</div>` : ''}
    ${content}${answers.condition === 'both' ? usedResultsContent(usedRecommendations) : ''}${relaxationContent}${alternativeContent}
    <div class="limitations"><div><span class="eyebrow">TRANSPARENȚĂ, ÎNAINTE DE TOATE</span><h2>Ce nu putem confirma încă.</h2></div><div><p>Filtrăm după buget, caroserie, parcare, locuri, cutie, motorizări, acces la încărcare, utilizare și dotările obligatorii documentate. Garanția preferată influențează ordinea, nu exclude mașini; prețul unei extensii contra cost nu este inclus în bugetul mașinii. Pentru siguranță, marcăm separat sistemele dorite documentate și pe cele neverificate.</p><p>Nu avem date comparabile pentru siguranța, confortul sau raportul calitate-preț general, deci nu desemnăm un „cel mai bun” la aceste categorii. Testele Euro NCAP istorice sunt context, nu scoruri aplicate automat configurațiilor actuale. Datele despre fiabilitate, garanții, spațiu și remorcare sunt incomplete; absența datelor nu indică lipsa unei dotări sau a unei garanții.</p><p>Estimările de combustibil folosesc prețul introdus de tine și WLTP. Nu calculăm costul anual total. Nici consumul, nici autonomia WLTP nu sunt garantate în trafic real, în special la autostradă.</p></div></div>
    <div class="results-end"><p>O alegere mai bună începe cu întrebările potrivite.</p><button class="button button-dark" id="restart" type="button">Reia chestionarul ↗</button></div>`;
  $('#edit-answers').addEventListener('click', () => { results.hidden = true; quiz.hidden = false; step = 0; renderStep(); });
  results.querySelectorAll('[data-energy-rate]').forEach(input => input.addEventListener('input', () => {
    const output = input.closest('.energy-calculator').querySelector('.energy-output');
    const price = Number(input.value);
    if (!input.value) {
      output.textContent = `Introdu un preț pentru a estima combustibilul la ${answers.annualKm} km/an.`;
    } else if (!Number.isFinite(price) || price <= 0 || price > 1000) {
      output.textContent = 'Introdu un preț mai mare decât 0 și cel mult 1.000 RON.';
    } else {
      const total = answers.annualKm / 100 * Number(input.dataset.energyRate) * price;
      output.textContent = `Aproximativ ${new Intl.NumberFormat('ro-RO', { maximumFractionDigits: 0 }).format(total)} RON/an pentru combustibil, pe baza WLTP. Nu include întreținere, taxe sau asigurare.`;
    }
  }));
  $('#restart').addEventListener('click', () => {
    Object.keys(answers).forEach(key => delete answers[key]);
    results.hidden = true; welcome.hidden = false; window.scrollTo(0, 0);
  });
  window.scrollTo(0, 0);
}

$('#start').addEventListener('click', () => { welcome.hidden = true; quiz.hidden = false; step = 0; renderStep(); });
form.addEventListener('change', event => {
  if (event.target.name === 'condition') {
    saveStep(false);
    renderStep();
  }
  if (event.target.name === 'charging') {
    const input = event.target;
    const all = [...form.querySelectorAll('[name="charging"]')];
    if (input.checked && (input.value === 'none' || input.value === 'unknown')) all.filter(other => other !== input).forEach(other => { other.checked = false; });
    else if (input.checked) all.filter(other => other.value === 'none' || other.value === 'unknown').forEach(other => { other.checked = false; });
  }
});
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!saveStep(true)) return;
  if (step < groups.length - 1) { step++; renderStep(); }
  else { quiz.hidden = true; results.hidden = false; renderResults(); }
});
$('#back').addEventListener('click', () => {
  saveStep(false);
  if (step === 0) { quiz.hidden = true; welcome.hidden = false; window.scrollTo(0, 0); }
  else { step--; renderStep(); }
});
