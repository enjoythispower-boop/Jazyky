/* Ruština A2 – slovíčka (2/2): volný čas, kultura, příroda, technika, služby, pocity, čas, fráze */
(function () {
  const { T } = JZ;

  JZ.add('ru', 'a2', {
    vocab: [
      { name: 'Sport a volný čas', words: T(`
        футбо́л|fotbal
        хокке́й|hokej
        баскетбо́л|basketbal
        волейбо́л|volejbal
        те́ннис|tenis
        бокс|box
        бег|běh
        пла́вание|plavání
        велоспо́рт|cyklistika
        лы́жный спорт|lyžování
        сноубо́рд|snowboard
        скалола́зание|lezectví
        гимна́стика|gymnastika
        атле́тика|atletika
        мяч|míč
        воро́та|branka; brána
        гол|gól
        ничья́|remíza
        побе́да|vítězství
        пораже́ние|porážka
        меда́ль|medaile
        ку́бок|pohár (trofej)`) },

      { name: 'Kultura a umění', words: T(`
        теа́тр|divadlo
        кино́|kino; film
        фильм|film
        мультфи́льм|kreslený film
        сериа́л|seriál
        конце́рт|koncert
        музе́й|muzeum
        библиоте́ка|knihovna
        кни́га|kniha
        журна́л|časopis
        газе́та|noviny
        му́зыка|hudba
        гита́ра|kytara
        пиани́но|klavír; piano
        скри́пка|housle
        бараба́ны|bicí; bubny
        та́нец|tanec
        танцева́ть|tancovat
        петь|zpívat
        фотографи́ровать|fotografovat
        фотогра́фия|fotografie
        ску́льптура|socha; sochařství
        архите́ктор|architekt
        диза́йн|design`) },

      { name: 'Příroda a počasí', words: T(`
        приро́да|příroda
        дере́во|strom
        цвето́к|květina
        трава́|tráva
        лист|list
        ве́тка|větev
        ко́рень|kořen
        сосна́|borovice
        берёза|bříza
        дуб|dub
        живо́тное|zvíře
        ло́шадь|kůň
        медве́дь|medvěd
        волк|vlk
        лиса́|liška
        пти́ца|pták
        ба́бочка|motýl
        пчела́|včela
        скала́|skála
        ка́мень|kámen
        снег|sníh
        дождь|déšť
        о́блако|oblak
        со́лнце|slunce
        моро́з|mráz`) },

      { name: 'Technika a internet', words: T(`
        компью́тер|počítač
        планше́т|tablet
        при́нтер|tiskárna
        нау́шники|sluchátka
        ка́мера|kamera; fotoaparát
        микрофо́н|mikrofon
        дина́мик|reproduktor
        ка́бель|kabel
        ада́птер|adaptér
        фле́шка|flash disk
        жёсткий диск|pevný disk
        па́пка|složka
        файл|soubor
        докуме́нт|dokument
        страни́ца|stránka
        по́иск|vyhledávání
        настро́йки|nastavení
        обновле́ние|aktualizace
        сбой|porucha; výpadek
        интерне́т|internet
        онла́йн|online
        ви́део|video
        сни́мок|fotografie; snímek`) },

      { name: 'Obchody a služby', words: T(`
        магази́н|obchod; prodejna
        суперма́ркет|supermarket
        пека́рня|pekárna
        оде́жда|oblečení
        о́бувь|obuv
        разме́р|velikost
        цвет|barva
        це́на|cena
        ски́дка|sleva
        нали́чные|hotovost
        опла́та ка́ртой|platba kartou
        сда́ча|vrácené peníze; drobné
        кошелёк|peněženka
        паке́т|igelitová taška; balíček
        корзи́на|košík
        теле́жка|nákupní vozík
        консульта́нт|prodavač; poradce (v obchodě)
        возвра́т|vrácení
        самовы́воз|osobní odběr
        по́чта|pošta
        посы́лка|balík; zásilka
        письмо́|dopis
        конве́рт|obálka
        ма́рка|známka
        банк|banka`) },

      { name: 'Pocity a emoce', words: T(`
        ра́дость|radost
        грусть|smutek
        сча́стье|štěstí
        любо́вь|láska
        дру́жба|přátelství
        благода́рность|vděčnost
        удивле́ние|překvapení; údiv
        разочарова́ние|zklamání
        стыд|stud; hanba
        вина́|vina
        жа́лость|lítost
        за́висть|závist
        ре́вность|žárlivost
        оби́да|urážka; křivda
        злость|zlost
        гнев|hněv
        облегче́ние|úleva
        удово́льствие|potěšení; požitek
        любопы́тство|zvědavost
        тоска́|stesk; melancholie
        беспоко́йство|neklid; obavy
        волне́ние|rozrušení; nervozita
        бо́дрость|svěžest; čilost
        весе́лье|veselí; zábava`) },

      { name: 'Čas a frekvence', words: T(`
        сего́дня|dnes
        за́втра|zítra
        вчера́|včera
        сейча́с|teď; nyní
        пото́м|pak; potom
        ра́ньше|dříve
        по́зже|později
        ско́ро|brzy
        уже́|už
        ещё|ještě
        то́лько что|právě teď
        одна́жды|jednou; kdysi
        иногда́|někdy
        ча́сто|často
        ре́дко|zřídka
        обы́чно|obvykle
        всегда́|vždy
        никогда́|nikdy
        ка́ждый день|každý den`) },

      { name: 'Spojky a příslovce', words: T(`
        и|a
        но|ale
        и́ли|nebo
        потому́ что|protože
        поэ́тому|proto
        е́сли|jestli; pokud
        как|jak; jako
        что|že; co
        кто|kdo
        где|kde
        куда́|kam
        отку́да|odkud
        почему́|proč
        заче́м|nač; za jakým účelem
        ско́лько|kolik
        како́й|jaký
        тако́й|takový
        друго́й|jiný; druhý
        тот же|tentýž; stejný
        то́же|také; též`) },

      { name: 'Užitečné fráze', words: T(`
        До́брое у́тро!|Dobré ráno!
        До́брый день!|Dobrý den!
        До́брый ве́чер!|Dobrý večer!
        Споко́йной но́чи!|Dobrou noc!
        Как дела́?|Jak se máš? / Jak se máte?
        У меня́ всё хорошо́.|Mám se dobře.
        Спаси́бо большо́е!|Mockrát děkuji!
        Пожа́луйста.|Prosím; není zač
        Прости́те.|Promiňte.
        Я не понима́ю.|Nerozumím.
        Повтори́те, пожа́луйста.|Zopakujte to prosím.
        Говори́те ме́дленнее.|Mluvte pomaleji.
        Что э́то зна́чит?|Co to znamená?
        Как э́то сказа́ть по-ру́сски?|Jak se to řekne rusky?
        Мне нужна́ по́мощь.|Potřebuji pomoc.
        Вы́зовите ско́рую!|Zavolejte záchranku!
        Где нахо́дится…?|Kde se nachází…?
        Ско́лько э́то сто́ит?|Kolik to stojí?
        Я потеря́лся. / Я потеря́лась.|Ztratil jsem se. / Ztratila jsem se.
        Подожди́те мину́тку.|Počkejte chvilku.
        До встре́чи!|Na shledanou!`) },

      { name: 'Jaký je? (další přídavná jména)', words: T(`
        ва́жный|důležitý
        ну́жный|potřebný
        возмо́жный|možný
        невозмо́жный|nemožný
        тру́дный|obtížný; těžký
        лёгкий|lehký; snadný
        просто́й|jednoduchý; prostý
        сло́жный|složitý
        интере́сный|zajímavý
        ску́чный|nudný
        краси́вый|krásný; hezký
        прия́тный|příjemný
        неприя́тный|nepříjemný
        вку́сный|chutný
        невку́сный|nechutný
        чи́стый|čistý
        гря́зный|špinavý
        све́тлый|světlý
        тёмный|tmavý
        широ́кий|široký`) },

      { name: 'Ruská realita', words: T(`
        Кремль|Kreml
        Кра́сная пло́щадь|Rudé náměstí
        Но́вый год|Nový rok
        Рождество́|Vánoce
        Па́сха|Velikonoce
        блины́|bliny; palačinky
        пельме́ни|pelmeně
        варе́ники|vareniky
        винегре́т|vinegret (salát)
        холоде́ц|huspenina
        окро́шка|okroška (studená polévka)
        рассо́льник|rassolnik (polévka)
        соля́нка|soljanka
        шашлы́к|šašlik
        чебуре́к|čeburek
        хачапу́ри|chačapuri
        плов|plov
        кефи́р|kefír
        ря́женка|rjaženka
        сгущёнка|slazené kondenzované mléko
        икра́|kaviár
        во́бла|vobla (sušená ryba)
        та́пки|pantofle; bačkory
        ва́ленки|válenky (plstěné boty)`) },

      { name: 'Domácnost a den', words: T(`
        кварти́ра|byt
        ко́мната|pokoj
        ку́хня|kuchyně
        спа́льня|ložnice
        гости́ная|obývací pokoj
        прихо́жая|předsíň
        балко́н|balkon
        окно́|okno
        дверь|dveře
        пол|podlaha
        потоло́к|strop
        стена́|stěna; zeď
        дива́н|pohovka
        ковёр|koberec
        што́ры|závěsy
        посу́да|nádobí
        шва́бра|mop
        ве́ник|koště; smeták
        сово́к|lopatka (na smetí)
        му́сор|odpadky; smetí
        пыль|prach
        грязь|špína; bláto
        поря́док|pořádek
        беспоря́док|nepořádek
        дома́шние дела́|domácí práce`) },

      { name: 'Zrádná slova II', words: T(`
        ро́дина|vlast; ne rodina
        уро́дливый|ošklivý; ne úrodný
        плодоро́дный|úrodný
        за́пах|vůně i zápach
        лук|cibule; luk
        луг|louka
        свет|světlo; svět
        мир|svět; mír
        поко́й|klid; ne pokoj
        внима́ние|pozornost; pozor
        разгово́р|rozhovor; povídání
        хозя́ин|majitel; hostitel`) },
    ],
  });
})();
