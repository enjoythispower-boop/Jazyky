/* Ruština A2 – slovíčka (1/2): vid, pohyb, město, cesty, zdraví, lidé, práce, studium */
(function () {
  const { T } = JZ;

  JZ.add('ru', 'a2', {
    vocab: [
      { name: 'Vidové dvojice I', words: T(`
        повторя́ть / повтори́ть|opakovat / zopakovat
        исправля́ть / испра́вить|opravovat / opravit
        проверя́ть / прове́рить|kontrolovat / zkontrolovat
        вспомина́ть / вспо́мнить|vzpomínat si / vzpomenout si
        узнава́ть / узна́ть|dozvídat se / dozvědět se; poznávat / poznat
        сове́товать / посове́товать|radit / poradit
        предлага́ть / предложи́ть|nabízet / nabídnout; navrhovat / navrhnout
        соглаша́ться / согласи́ться|souhlasit / vyslovit souhlas
        отка́зываться / отказа́ться|odmítat / odmítnout
        успева́ть / успе́ть|stíhat / stihnout
        отстава́ть / отста́ть|zaostávat / zaostat; zůstávat pozadu
        ошиба́ться / ошиби́ться|mýlit se / zmýlit se
        надева́ть / наде́ть|oblékat si / obléknout si
        раздева́ться / разде́ться|svlékat se / svléknout se
        одева́ться / оде́ться|oblékat se / obléknout se
        просыпа́ться / просну́ться|probouzet se / probudit se
        засыпа́ть / засну́ть|usínat / usnout
        умыва́ться / умы́ться|umývat se / umýt se
        причёсываться / причеса́ться|česat se / učesat se
        бри́ться / побри́ться|holit se / oholit se
        купа́ться / искупа́ться|koupat se / vykoupat se
        отдыха́ть / отдохну́ть|odpočívat / odpočinout si
        гуля́ть / погуля́ть|procházet se / projít se
        тренирова́ться / потренирова́ться|trénovat / zatrénovat si`) },

      { name: 'Vidové dvojice II', words: T(`
        оставля́ть / оста́вить|nechávat / nechat
        класть / положи́ть|pokládat / položit
        ста́вить / поста́вить|stavět / postavit; dávat na místo
        ве́шать / пове́сить|věšet / pověsit
        держа́ть / подержа́ть|držet / podržet
        броса́ть / бро́сить|házet / hodit; nechávat / nechat
        лови́ть / пойма́ть|chytat / chytit
        пря́тать / спря́тать|schovávat / schovat
        отправля́ть / отпра́вить|odesílat / odeslat
        передава́ть / переда́ть|předávat / předat; vyřizovat / vyřídit
        приноси́ть / принести́|přinášet / přinést
        уноси́ть / унести́|odnášet / odnést
        приводи́ть / привести́|přivádět / přivést
        уводи́ть / увести́|odvádět / odvést
        привози́ть / привезти́|přivážet / přivézt
        увози́ть / увезти́|odvážet / odvézt
        провожа́ть / проводи́ть|doprovázet / doprovodit; vyprovázet / vyprovodit
        разреша́ть / разреши́ть|dovolovat / dovolit
        запреща́ть / запрети́ть|zakazovat / zakázat
        тре́бовать / потре́бовать|vyžadovat / vyžádat si
        проси́ть / попроси́ть|prosit / poprosit; žádat / požádat
        благодари́ть / поблагодари́ть|děkovat / poděkovat
        поздравля́ть / поздра́вить|blahopřát / poblahopřát; gratulovat / pogratulovat`) },

      { name: 'Pohybová slovesa', words: T(`
        приходи́ть|přicházet
        уходи́ть|odcházet
        приезжа́ть|přijíždět
        уезжа́ть|odjíždět
        прилета́ть|přilétat
        улета́ть|odlétat
        приплыва́ть|připlouvat
        уплыва́ть|odplouvat
        прибега́ть|přibíhat
        убега́ть|utíkat; odbíhat
        вбега́ть|vbíhat
        выбега́ть|vybíhat
        перебега́ть|přebíhat
        подбега́ть к|přibíhat k
        отходи́ть от|odstupovat od; odcházet od
        подъезжа́ть к|přijíždět k
        отъезжа́ть от|odjíždět od
        проезжа́ть ми́мо|projíždět kolem
        заезжа́ть к|zastavovat se u (autem)
        доходи́ть до|docházet k
        спуска́ться|scházet dolů; sestupovat
        поднима́ться|stoupat; jít nahoru
        кати́ться|sjíždět; kutálet se
        ползти́|lézt; plazit se
        тащи́ть|vláčet; táhnout`) },

      { name: 'Ve městě', words: T(`
        пло́щадь|náměstí
        мост|most
        бульва́р|bulvár
        парк|park
        фонта́н|fontána
        ста́туя|socha
        архитекту́ра|architektura
        зда́ние|budova
        ба́шня|věž
        кре́пость|pevnost
        дворе́ц|palác
        стадио́н|stadion
        ры́нок|trh; tržnice
        вокза́л|nádraží
        остано́вка|zastávka
        метро́|metro
        подзе́мный перехо́д|podchod
        фона́рь|pouliční lampa; svítilna
        скаме́йка|lavička
        у́рна|odpadkový koš
        а́дрес|adresa
        почто́вый и́ндекс|poštovní směrovací číslo
        ка́рта го́рода|mapa města
        путь|trasa; cesta`) },

      { name: 'Na cestách', words: T(`
        па́спорт|pas
        ви́за|vízum
        биле́т|jízdenka; vstupenka; letenka
        поса́дочный тало́н|palubní vstupenka
        чемода́н|kufr
        рюкза́к|batoh
        су́мка|taška
        табло́|informační tabule
        зал ожида́ния|čekárna
        по́езд|vlak
        трамва́й|tramvaj
        тролле́йбус|trolejbus
        такси́|taxi
        велосипе́д|kolo
        самолёт|letadlo
        кора́бль|loď
        ло́дка|člun; loďka
        паро́м|trajekt
        грани́ца|hranice
        страна́|země
        столи́ца|hlavní město
        о́стров|ostrov
        пляж|pláž
        го́ры|hory
        лес|les`) },

      { name: 'V hotelu', words: T(`
        гости́ница|hotel
        брони́рование|rezervace
        сто́йка регистра́ции|recepční pult
        ключ|klíč
        ка́рточка от но́мера|karta od pokoje
        эта́ж|patro
        лифт|výtah
        ле́стница|schodiště; žebřík
        коридо́р|chodba
        крова́ть|postel
        матра́с|matrace
        шкаф|skříň
        стол|stůl
        стул|židle
        кре́сло|křeslo
        ла́мпа|lampa
        телеви́зор|televizor
        холоди́льник|lednice
        ча́йник|konvice
        душ|sprcha
        ва́нна|vana
        ра́ковина|umyvadlo; dřez
        зе́ркало|zrcadlo
        мы́ло|mýdlo
        шампу́нь|šampon`) },

      { name: 'Restaurace a vaření', words: T(`
        меню́|menu; jídelní lístek
        блю́до|pokrm; jídlo
        суп|polévka
        сала́т|salát
        котле́та|karbanátek; mletý řízek
        ку́рица|kuře; slepice
        ры́ба|ryba
        мя́со|maso
        рис|rýže
        карто́шка|brambory
        о́вощи|zelenina
        фру́кты|ovoce
        хлеб|chléb
        сыр|sýr
        яйцо́|vejce
        со́ус|omáčka
        соль|sůl
        са́хар|cukr
        пе́рец|pepř; paprika
        кастрю́ля|hrnec
        сковорода́|pánev
        духо́вка|trouba (na pečení)
        плита́|sporák
        ми́ска|miska`) },

      { name: 'U lékaře', words: T(`
        врач|lékař
        медсестра́|zdravotní sestra
        больни́ца|nemocnice
        апте́ка|lékárna
        боле́знь|nemoc
        температу́ра|teplota
        жар|horečka; horko
        головна́я боль|bolest hlavy
        зубна́я боль|bolest zubu
        боль в спине́|bolest zad
        ра́на|rána; zranění
        перело́м|zlomenina
        ожо́г|popálenina
        отравле́ние|otrava
        диаре́я|průjem
        рво́та|zvracení
        сла́бость|slabost
        головокруже́ние|závrať
        о́бморок|mdloba
        опера́ция|operace
        рентге́н|rentgen
        приви́вка|očkování
        витами́ны|vitamíny
        мазь|mast
        гра́дусник|teploměr`) },

      { name: 'Vzhled', words: T(`
        рост|výška postavy; vzrůst
        вес|hmotnost; váha
        лицо́|obličej
        лоб|čelo
        бровь|obočí
        ресни́цы|řasy
        нос|nos
        рот|ústa
        гу́бы|rty
        зу́бы|zuby
        подборо́док|brada
        ше́я|krk
        плечо́|rameno
        рука́|ruka; paže
        па́лец|prst
        нога́|noha
        коле́но|koleno
        спина́|záda
        грудь|hrudník; prsa
        ко́жа|kůže
        причёска|účes
        дли́нные во́лосы|dlouhé vlasy
        коро́ткие во́лосы|krátké vlasy
        кудря́вые во́лосы|kudrnaté vlasy`) },

      { name: 'Povaha', words: T(`
        до́брый|laskavý; dobrý
        злой|zlý; naštvaný
        весёлый|veselý
        гру́стный|smutný
        сме́лый|odvážný
        трусли́вый|zbabělý
        у́мный|chytrý
        глу́пый|hloupý
        тала́нтливый|talentovaný
        акти́вный|aktivní
        пасси́вный|pasivní
        энерги́чный|energický
        отве́тственный|zodpovědný
        пунктуа́льный|dochvilný
        внима́тельный|pozorný; ohleduplný
        забы́вчивый|zapomnětlivý
        любопы́тный|zvědavý
        ре́внивый|žárlivý
        оби́дчивый|urážlivý; vztahovačný
        хи́трый|vychytralý
        си́льный|silný
        сла́бый|slabý
        не́жный|něžný; jemný
        стро́гий|přísný
        дружелю́бный|přátelský`) },

      { name: 'Rodina a vztahy', words: T(`
        роди́тели|rodiče
        муж|manžel
        жена́|manželka
        сын|syn
        дочь|dcera
        ребёнок|dítě
        младе́нец|miminko
        подро́сток|dospívající
        тесть|tchán (otec manželky)
        тёща|tchyně (matka manželky)
        свёкор|tchán (otec manžela)
        свекро́вь|tchyně (matka manžela)
        зять|zeť
        сноха́|snacha
        неве́ста|nevěsta; snoubenka
        жени́х|ženich; snoubenec
        вдова́|vdova
        вдове́ц|vdovec
        близнецы́|dvojčata
        сирота́|sirotek
        усынови́ть|adoptovat`) },

      { name: 'Práce a kancelář', words: T(`
        профе́ссия|profese
        зарпла́та|mzda; plat
        пре́мия|prémie; bonus
        больни́чный|neschopenka
        гра́фик рабо́ты|rozvrh práce
        сме́на|směna
        сверхуро́чные|přesčasy
        зада́ние|úkol
        прое́кт|projekt
        срок|lhůta; termín
        результа́т|výsledek
        оши́бка|chyba
        при́быль|zisk
        расхо́ды|výdaje
        бюдже́т|rozpočet
        прода́жи|prodeje
        покупа́тель|zákazník; kupující
        поставщи́к|dodavatel
        склад|sklad
        доста́вка|doručení; dodávka
        зака́зчик|objednavatel; zákazník
        бухга́лтер|účetní
        юри́ст|právník
        инжене́р|inženýr
        учи́тель|učitel
        продаве́ц|prodavač`) },

      { name: 'Studium', words: T(`
        шко́ла|škola
        класс|třída; ročník
        уро́к|vyučovací hodina; lekce
        контро́льная рабо́та|písemná práce
        тетра́дь|sešit
        ру́чка|propiska
        каранда́ш|tužka
        лине́йка|pravítko
        доска́|tabule; prkno
        мел|křída
        портфе́ль|aktovka; školní taška
        расписа́ние|rozvrh
        переме́на|přestávka (ve škole)
        кани́кулы|prázdniny
        предме́т|předmět
        матема́тика|matematika
        исто́рия|historie; dějepis
        геогра́фия|zeměpis
        биоло́гия|biologie
        хи́мия|chemie
        фи́зика|fyzika
        литерату́ра|literatura
        рисова́ние|kreslení; výtvarná výchova
        физкульту́ра|tělesná výchova`) },
    ],
  });
})();
