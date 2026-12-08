# Pe drumul tău

Un prototip web în limba română pentru explorarea unor configurații auto disponibile în România. Deschide `index.html` în browser; nu sunt necesare instalare sau cont. Fonturile externe necesită internet, dar aplicația folosește fonturi alternative dacă nu se încarcă.

Chestionarul conține 31 de întrebări, dintre care două sunt afișate doar pentru second-hand sau ambele condiții. Numai tipul de achiziție și bugetul sunt obligatorii. Răspunsurile rămân în memoria paginii și se pierd la reîncărcare.

## Catalog și limitări

- Catalogul conține configurații noi documentate, inclusiv modelele din lista solicitată, Mitsubishi și Subaru, dar nu acoperă întreaga piață sau toate configurațiile fiecărui model. Sursele și prețurile de referință sunt indicate la fiecare rezultat; acestea nu sunt oferte live și trebuie confirmate la dealer. Date consultate la 8 decembrie 2026.
- Prețurile promoționale cu termen și preț de listă cunoscut revin la prețul de listă după expirare. Când singurul preț cunoscut are termen expirat, configurația nu este comparată cu bugetul și apare într-o notificare separată; cere o ofertă actuală. Ofertele de stoc se pot schimba chiar înainte de expirare.
- Nu există deocamdată oferte second-hand verificate. Dacă utilizatorul selectează exclusiv second-hand, aplicația explică această limitare; dacă selectează ambele, sunt afișate doar mașini noi.
- Filtrele folosesc bugetul, caroseria sau caroserii multiple, restricția de mașină mică, numărul de locuri, cutia și motorizările acceptate. Liftback-urile cu profil de sedan pot apărea și la filtrul sedan. Electricele sunt excluse dacă utilizatorul declară că nu are acces la încărcare; cele cu autonomie WLTP de cel mult 250 km sunt excluse pentru drumuri obișnuite de peste 400 km sau autostradă și drumuri lungi frecvente. Mild hybrid, full hybrid și plug-in hybrid sunt categorii distincte; o configurație care combină GPL și mild hybrid apare la oricare dintre aceste filtre.
- Tracțiunea integrală este verificată pe configurație, nu pe model: de exemplu, Duster 4×2 și Duster tribrid 4×4 sunt versiuni separate. Nu presupunem că opționalele unui alt exemplar sunt incluse în preț. Oferta exactă, stocul și dotările trebuie confirmate la dealer.
- Pragul preferat de garanție (2, 5 sau 7 ani) influențează ordinea, fără a exclude mașini. Include extensii documentate, cum sunt Toyota Relax și Ford Protect, ale căror condiții, costuri și limite sunt afișate separat. La kilometrajul anual indicat, o limită de kilometri atinsă înaintea pragului împiedică punctarea; estimarea nu garantează durata efectivă. Costul unei extensii nu este inclus în comparația bugetului mașinii. Garanțiile neverificate nu sunt considerate absente.
- Dotările obligatorii trebuie să fie documentate pentru configurația respectivă. Toate variantele care trec celelalte filtre, dar au dotări neconfirmate sau documentate ca absente, sunt prezentate separat; informațiile lipsă nu sunt considerate automat absente. Dacă nu există potriviri confirmate, o secțiune distinctă arată ce variante ar deveni eligibile prin renunțarea la o singură dotare cunoscută ca absentă, fără a modifica răspunsurile. Sistemele de siguranță dorite sunt preferințe, nu filtre.
- Variantele de verificat afișează prețul, motorizarea, puterea, cutia, consumul/autonomia și garanția documentată, precum și un punct bun și un compromis. Datele necunoscute sunt marcate ca atare; nu desemnăm cele mai fiabile, confortabile sau mai avantajoase mașini fără date comparabile.
- Clasamentul folosește numai unele date disponibile despre utilizare, autonomie, încărcare, dotări, putere, volum portbagaj, remorcare și garanție, cu explicații. Nu este un scor general de confort, siguranță sau fiabilitate. Datele incomplete nu înseamnă că alte configurații nu au aceste calități. Testele Euro NCAP istorice sunt informații de context, nu scoruri pentru configurațiile actuale.
- Pentru criteriile care nu pot fi comparate, cum sunt fiabilitatea, costul total sau montarea scaunelor de copii, rezultatele oferă verificări personalizate, nu punctaje inventate. Pentru unele mașini, utilizatorul poate introduce prețul combustibilului și obține o estimare anuală bazată pe kilometrajul introdus și consumul WLTP.
- Consumul și autonomia WLTP sunt valori de test, nu garanții de utilizare reală.

Aplicația este statică, fără server, cont sau serviciu de analiză. Linkurile către surse și fonturile externe implică totuși conexiuni la site-urile respective.

## Teste

Deschide `tests.html` într-un browser și verifică mesajul afișat.
