/* Ruština A1 – další slovíčka (přízvuk je vyznačen čárkou nad samohláskou) */
(function () {
  const { T } = JZ;

  JZ.add('ru', 'a1', {
    vocab: [
      { name: 'Spojky a příslovce', words: T(`
        и|a (spojka)
        а|a (ale; kdežto)
        но|ale
        и́ли|nebo
        потому́ что|protože
        е́сли|jestli; když
        что|že; co
        когда́|když; kdy
        где|kde
        куда́|kam
        отку́да|odkud
        почему́|proč
        заче́м|proč; nač
        ско́лько|kolik
        како́й|jaký
        чей|čí
        вчера́|včera
        сего́дня|dnes
        за́втра|zítra
        по́здно|pozdě
        ра́но|časně; brzy ráno
        бы́стро|rychle
        ме́дленно|pomalu
        хорошо́|dobře
        пло́хо|špatně
        легко́|lehce; snadno
        тру́дно|těžko; obtížně
        далеко́|daleko
        бли́зко|blízko
        спра́ва|vpravo
        сле́ва|vlevo
        опя́ть|znovu; zase
        наконе́ц|konečně
        коне́чно|samozřejmě`) },

      { name: 'Dny a měsíce', words: T(`
        понеде́льник|pondělí
        вто́рник|úterý
        среда́|středa
        четве́рг|čtvrtek
        пя́тница|pátek
        суббо́та|sobota
        воскресе́нье|neděle
        янва́рь|leden
        апре́ль|duben
        ию́ль|červenec
        октя́брь|říjen
        у́тром|ráno (kdy)
        днём|ve dne; přes den
        ве́чером|večer (kdy)
        но́чью|v noci
        час|hodina
        мину́та|minuta
        вре́мя|čas
        календа́рь|kalendář
        рабо́чий день|pracovní den
        позавчера́|předevčírem
        на э́той неде́ле|tento týden
        в про́шлом году́|vloni; minulý rok
        в бу́дущем году́|příští rok`) },

      { name: 'Čísla od 11', words: T(`
        два́дцать|dvacet
        сто|sto
        четы́реста|čtyři sta
        шестьсо́т|šest set
        семьсо́т|sedm set
        восемьсо́т|osm set
        девятьсо́т|devět set
        миллио́н|milion
        четвёртый|čtvrtý
        пя́тый|pátý
        шесто́й|šestý
        седьмо́й|sedmý
        восьмо́й|osmý
        девя́тый|devátý
        деся́тый|desátý
        оди́ннадцатый|jedenáctý
        двена́дцатый|dvanáctý
        двадца́тый|dvacátý
        со́тый|stý
        па́ра|pár; dvojice
        о́ба|oba
        не́сколько|několik
        мно́гие|mnozí
        че́тверть|čtvrtina`) },

      { name: 'Oblečení', words: T(`
        костю́м|oblek
        плащ|pláštěnka; plášť
        ма́йка|tílko
        то́лстовка|mikina
        ко́фта|svetr; halenka
        блу́зка|halenka
        шо́рты|kraťasy
        спорти́вные штаны́|tepláky
        колго́тки|punčocháče
        трусы́|spodky; slipy
        бюстга́льтер|podprsenka
        пижа́ма|pyžamo
        купа́льник|plavky (dámské)
        пла́вки|plavky (pánské)
        сапоги́|kozačky; vysoké boty
        ту́фли|polobotky; lodičky
        санда́лии|sandály
        та́почки|pantofle; bačkory
        реме́нь|pásek; řemen
        су́мка|taška; kabelka`) },

      { name: 'Tělo a zdraví', words: T(`
        ше́я|krk; šíje
        плечо́|rameno
        грудь|hrudník; prsa
        па́лец|prst
        коле́но|koleno
        локо́ть|loket
        ко́жа|kůže; pleť
        кровь|krev
        кость|kost
        мы́шца|sval
        желу́док|žaludek
        го́рло|hrdlo; krk (uvnitř)
        ка́шель|kašel
        на́сморк|rýma
        боль|bolest
        ра́на|rána; zranění
        апте́ка|lékařna
        табле́тка|tabletka; prášek
        уко́л|injekce
        вы́здоравливать / вы́здороветь|uzdravovat se / uzdravit se
        чиха́ть / чихну́ть|kýchat / kýchnout
        ка́шлять|kašlat`) },

      { name: 'Počasí a roční období', words: T(`
        ту́ча|temný mrak
        гроза́|bouřka
        мо́лния|blesk
        гром|hrom
        ра́дуга|duha
        град|kroupy
        роса́|rosa
        лёд|led
        снежи́нка|sněhová vločka
        лу́жа|kaluž
        со́лнечно|slunečno
        па́смурно|zataženo; pošmourno
        ве́трено|větrno
        сы́ро|vlhko
        ду́шно|dusno
        прохла́дно|chladno (příjemně)
        я́сно|jasno
        прогно́з пого́ды|předpověď počasí
        кли́мат|podnebí; klima
        сезо́н|sezona; období
        похолода́ние|ochlazení
        потепле́ние|oteplení`) },

      { name: 'Povolání a práce', words: T(`
        полице́йский|policista
        пожа́рный|hasič
        актёр / актри́са|herec / herečka
        певе́ц / певи́ца|zpěvák / zpěvačka
        писа́тель|spisovatel
        спортсме́н / спортсме́нка|sportovec / sportovkyně
        фе́рмер|farmář; zemědělec
        строи́тель|stavební dělník; stavitel
        парикма́хер|kadeřník; holič
        меха́ник|mechanik
        эле́ктрик|elektrikář
        санте́хник|instalatér
        юри́ст|právník
        перево́дчик|překladatel; tlumočník
        учёный|vědec
        дире́ктор|ředitel
        секрета́рь|sekretář; tajemník
        безрабо́тный|nezaměstnaný
        рабо́чее ме́сто|pracovní místo
        собесе́дование|pracovní pohovor
        о́пыт рабо́ты|pracovní zkušenosti`) },

      { name: 'Škola a učení', words: T(`
        шко́ла|škola
        класс|třída; učebna
        доска́|tabule
        уче́бник|učebnice
        слова́рь|slovník
        страни́ца|stránka
        бу́ква|písmeno
        предло́г|předložka (gramatická)
        глаго́л|sloveso
        существи́тельное|podstatné jméno
        прилага́тельное|přídavné jméno
        вопро́с|otázka
        отве́т|odpověď
        приме́р|příklad
        тест|test
        оце́нка|známka; hodnocení
        уче́бный план|studijní plán
        переме́на|přestávka (ve škole)
        кабине́т|kabinet; pracovna
        чита́льный зал|čítárna`) },

      { name: 'Volný čas', words: T(`
        му́зыка|hudba
        пе́сня|píseň
        гита́ра|kytara
        пиани́но|klavír; piano
        кни́га|kniha
        рома́н|román
        расска́з|povídka; vyprávění
        стихи́|básně; verše
        сериа́л|seriál
        мультфи́льм|kreslený film
        игра́|hra
        ка́рты|karty (hrací)
        насто́льная игра́|desková hra
        велосипе́д|jízdní kolo
        коньки́|brusle
        лы́жи|lyže
        бассе́йн|bazén
        рыба́лка|rybaření
        похо́д|túra; výšlap
        пала́тка|stan
        костёр|táborák; oheň
        пикни́к|piknik`) },

      { name: 'Byt a nábytek', words: T(`
        кварти́ра|byt
        ко́мната|pokoj; místnost
        ку́хня|kuchyně
        дверь|dveře
        окно́|okno
        ключ|klíč
        крова́ть|postel
        стол|stůl
        табуре́тка|stolička; taburet
        ковёр|koberec
        занаве́ска|záclona; závěs
        ту́мбочка|noční stolek
        комо́д|komoda
        пи́сьменный стол|psací stůl
        стира́льная маши́на|pračka
        духо́вка|trouba (na pečení)
        микроволно́вка|mikrovlnka
        пылесо́с|vysavač
        утю́г|žehlička
        фен|fén`) },

      { name: 'Nakupování a peníze', words: T(`
        магази́н|obchod
        о́тдел|oddělení
        вы́бор|výběr
        покупа́тель|zákazník; kupující
        чек|účtenka
        гара́нтия|záruka
        возвра́т|vrácení (zboží)
        обме́н|výměna
        ка́чество|kvalita
        це́нник|cenovka
        весы́|váha
        теле́жка|nákupní vozík
        корзи́на|košík
        о́чередь|fronta
        банкома́т|bankomat
        счёт|účet
        долг|dluh
        креди́т|úvěr; kredit
        валю́та|měna
        до́ллар|dolar
        е́вро|euro`) },

      { name: 'Doprava a cestování', words: T(`
        авто́бус|autobus
        маши́на|auto; stroj
        мотоци́кл|motocykl
        по́езд|vlak
        кора́бль|loď
        ло́дка|člun; loďka
        пассажи́р|cestující
        биле́т|jízdenka; vstupenka
        платфо́рма|nástupiště
        вокза́л|nádraží
        аэропо́рт|letiště
        рейс|let; spoj
        поса́дка|nástup; přistání
        бага́ж|zavazadla
        доро́га|cesta; silnice
        у́лица|ulice
        перекрёсток|křižovatka
        светофо́р|semafor
        мост|most
        пешехо́д|chodec
        права́|řidičský průkaz
        запра́вка|čerpací stanice`) },

      { name: 'Slovesa každého dne', words: T(`
        де́лать / сде́лать|dělat / udělat
        жить|žít; bydlet
        мочь|moci; umět
        знать|vědět; znát
        понима́ть / поня́ть|rozumět / pochopit
        говори́ть / сказа́ть|mluvit; říkat / říct
        слу́шать|poslouchat
        слы́шать / услы́шать|slyšet / zaslechnout
        чита́ть / прочита́ть|číst / přečíst
        писа́ть / написа́ть|psát / napsat
        смотре́ть / посмотре́ть|dívat se / podívat se
        есть / съесть|jíst / sníst
        пить / вы́пить|pít / vypít
        спать|spát
        гуля́ть|procházet se; být venku
        е́здить|jezdit
        ходи́ть|chodit
        бежа́ть / побежа́ть|běžet / rozběhnout se
        ждать|čekat
        иска́ть|hledat
        находи́ть / найти́|nacházet / najít
        покупа́ть|kupovat
        тра́тить / потра́тить|utrácet / utratit
        гото́виться / пригото́виться|připravovat se / připravit se
        одева́ться / оде́ться|oblékat se / obléct se
        умыва́ться / умы́ться|mýt se / umýt se (obličej; ruce)
        бри́ться / побри́ться|holit se / oholit se
        улыба́ться / улыбну́ться|usmívat se / usmát se
        пла́кать / запла́кать|plakat / rozplakat se
        молча́ть|mlčet
        крича́ть / кри́кнуть|křičet / křiknout`) },

      { name: 'Jaký je? (přídavná jména)', words: T(`
        ста́рый|starý
        но́вый|nový
        большо́й|velký
        ма́ленький|malý
        хоро́ший|dobrý
        плохо́й|špatný
        краси́вый|krásný; hezký
        некраси́вый|ošklivý; nehezký
        интере́сный|zajímavý
        ску́чный|nudný
        лёгкий|lehký; snadný
        тру́дный|těžký; obtížný
        бы́стрый|rychlý
        ме́дленный|pomalý
        си́льный|silný
        сла́бый|slabý
        весёлый|veselý
        гру́стный|smutný
        серьёзный|vážný
        споко́йный|klidný
        уста́лый|unavený
        голо́дный|hladový
        сы́тый|najedený; sytý
        жа́дный|chamtivý; lakomý
        ще́дрый|štědrý
        че́стный|poctivý; čestný
        фальши́вый|falešný`) },

      { name: 'Jídlo na trhu a v kuchyni', words: T(`
        хлеб|chléb
        бу́лка|houska; žemle
        сыр|sýr
        тво́рог|tvaroh
        смета́на|zakysaná smetana
        кефи́р|kefír
        йо́гурт|jogurt
        мя́со|maso
        говя́дина|hovězí maso
        свини́на|vepřové maso
        ры́ба|ryba
        карто́фель|brambory
        чесно́к|česnek
        пе́рец|pepř; paprika
        я́блоко|jablko
        гру́ша|hruška
        бана́н|banán
        апельси́н|pomeranč
        лимо́н|citron
        виногра́д|hrozny; vinná réva
        клубни́ка|jahody
        оре́хи|ořechy`) },

      { name: 'Příroda a zvířata', words: T(`
        земля́|země; půda
        песо́к|písek
        ка́мень|kámen
        холм|kopec; pahorek
        доли́на|údolí
        водопа́д|vodopád
        руче́й|potok
        пруд|rybník
        за́лив|záliv
        пусты́ня|poušť
        джу́нгли|džungle
        сад|zahrada; sad
        парк|park
        лист|list
        ве́тка|větev
        ко́рень|kořen
        свинья́|prase
        овца́|ovce
        коза́|koza
        у́тка|kachna
        мышь|myš
        за́яц|zajíc`) },

      { name: 'Pocity a užitečné fráze', words: T(`
        страх|strach
        стыд|stud; hanba
        удивле́ние|překvapení; údiv
        наде́жда|naděje
        дру́жба|přátelství
        уста́лость|únava
        го́лод|hlad
        жа́жда|žízeň
        мне ве́село|je mi veselo; bavím se
        мне гру́стно|je mi smutno
        мне интере́сно|zajímá mě to; je mi to zajímavé
        я бою́сь|bojím se
        я наде́юсь|doufám
        по-мо́ему|podle mě
        наве́рное|asi; pravděpodobně
        мо́жет быть|možná
        к сожале́нию|bohužel
        к сча́стью|naštěstí
        До́брое у́тро!|Dobré ráno!
        Споко́йной но́чи!|Dobrou noc!
        Уда́чи!|Hodně štěstí! (při něčem)
        Прия́тно познако́миться!|Těší mě! (při seznámení)`) },

      { name: 'Lidé a místa', words: T(`
        мужчи́на|muž
        же́нщина|žena
        ма́льчик|chlapec
        де́вочка|děvče; dívka
        ребёнок|dítě
        друг|přítel; kamarád
        подру́га|kamarádka; přítelkyně
        муж|manžel
        жена́|manželka
        сын|syn
        дочь|dcera
        брат|bratr
        сестра́|sestra
        де́душка|dědeček
        ба́бушка|babička
        дере́вня|vesnice
        столи́ца|hlavní město`) },
    ],
  });
})();
