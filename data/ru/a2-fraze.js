/* Ruština A2 – fráze: lékař, vlak, telefon, návštěva, problémy a ustálená spojení (přízvuk je vyznačen) */
(function () {
  const { T } = JZ;

  JZ.add('ru', 'a2', {
    phrases: [
      { name: 'U lékaře a v lékárně', items: T(`
        У меня́ кру́жится голова́.|Točí se mi hlava.
        У меня́ ка́шель и на́сморк.|Mám kašel a rýmu.
        У меня́ боли́т живо́т.|Bolí mě břicho.
        У меня́ боли́т зуб.|Bolí mě zub.
        Мне ну́жна ско́рая по́мощь.|Potřebuju záchranku.
        Апте́ка рабо́тает но́чью?|Je lékárna otevřená v noci?
        Да́йте мне что́-то от температу́ры.|Dejte mi něco na horečku.
        Ну́жен ли реце́пт на э́тот препара́т?|Je na tenhle přípravek potřeba recept?
        Принима́йте лека́рство по́сле еды́.|Užívejte lék po jídle.
        Табле́тку ну́жно принима́ть у́тром и ве́чером.|Tabletu je třeba užívat ráno a večer.
        У меня́ аллерги́я на молоко́.|Mám alergii na mléko.
        Я чу́вствую себя́ лу́чше.|Cítím se lépe.
        Как давно́ у вас э́ти симпто́мы?|Jak dlouho máte tyhle příznaky?`) },

      { name: 'Na nádraží a ve vlaku', items: T(`
        Отку́да отправля́ется по́езд в Каза́нь?|Odkud odjíždí vlak do Kazaně?
        На ско́лько заде́рживается по́езд?|O kolik má vlak zpoždění?
        Мой ваго́н в нача́ле по́езда?|Je můj vagon na začátku vlaku?
        Прости́те, э́то ме́сто за́нято.|Promiňte, tohle místo je obsazené.
        Вы не возража́ете, е́сли я ся́ду у окна́?|Nevadí vám, když si sednu k oknu?
        Где ваго́н-рестора́н?|Kde je jídelní vůz?
        Остано́вка бу́дет до́лгой?|Bude zastávka dlouhá?
        Мне выходи́ть на сле́дующей ста́нции.|Vystupuju na příští stanici.
        Где мо́жно оста́вить бага́ж?|Kde si můžu nechat zavazadla?
        Я не успе́л на по́езд.|Nestihl jsem vlak.
        Биле́т в одну́ сто́рону, пожа́луйста.|Jízdenku jen tam, prosím.
        Во ско́лько по́езд прибыва́ет в Москву́?|V kolik vlak přijíždí do Moskvy?`) },

      { name: 'Telefon a zprávy', items: T(`
        Слу́шаю вас.|Poslouchám vás.
        Позови́те, пожа́луйста, А́нну к телефо́ну.|Zavolejte prosím Annu k telefonu.
        Связь о́чень плоха́я.|Spojení je hodně špatné.
        Я позвоню́ вам че́рез час.|Zavolám vám za hodinu.
        Переда́йте ему́, что я уже́ вы́ехал.|Vyřiďte mu, že už jsem vyjel.
        Позвони́ мне, когда́ бу́дешь до́ма.|Zavolej mi, až budeš doma.
        Запиши́ мой но́мер телефо́на.|Zapiš si moje telefonní číslo.
        Телефо́н разряди́лся.|Telefon se vybil.
        Здесь пло́хо ло́вит сигна́л.|Tady je špatný signál.
        Абоне́нт не отвеча́ет.|Volaný neodpovídá.
        Отпра́вь мне ссы́лку.|Pošli mi odkaz.
        Вы набра́ли непра́вильный но́мер.|Vytočil jste špatné číslo.`) },

      { name: 'Návštěva a pozvání', items: T(`
        Заходи́ к нам в суббо́ту!|Zastav se u nás v sobotu!
        Проходи́те в ко́мнату, пожа́луйста.|Pojďte prosím do pokoje.
        Располага́йтесь удо́бнее.|Udělejte si pohodlí.
        Бери́те ещё сала́т.|Vezměte si ještě salát.
        Вам нали́ть ещё ча́ю?|Mám vám nalít ještě čaj?
        Пиро́г получи́лся о́чень вку́сным.|Koláč se moc povedl.
        Спаси́бо, что позва́ли меня́.|Děkuju, že jste mě pozvali.
        Мо́жно доба́вки?|Můžu si přidat?
        Спаси́бо, я уже́ нае́лся.|Děkuju, už jsem se najedl.
        Нам уже́ пора́ уходи́ть.|Už musíme jít.
        Ве́чер прошёл замеча́тельно.|Večer byl skvělý.
        Бу́дем ра́ды ви́деть вас сно́ва!|Budeme rádi, když přijdete zas!`) },

      { name: 'Problémy a pomoc', items: T(`
        У меня́ укра́ли телефо́н в метро́.|Ukradli mi telefon v metru.
        Я потеря́л ключи́ от до́ма.|Ztratil jsem klíče od domu.
        Мне ну́жно обрати́ться в поли́цию.|Musím se obrátit na policii.
        Вы́зовите поли́цию, пожа́луйста.|Zavolejte prosím policii.
        Ка́рта застря́ла в банкома́те.|Karta uvízla v bankomatu.
        Как заблоки́ровать ка́рту по телефо́ну?|Jak zablokuju kartu po telefonu?
        Мой рейс отмени́ли.|Můj let zrušili.
        Мой чемода́н потеря́лся в аэропорту́.|Můj kufr se ztratil na letišti.
        Кто мо́жет перевести́ с англи́йского?|Kdo umí překládat z angličtiny?
        Что здесь произошло́?|Co se tady stalo?
        Сохраня́йте споко́йствие, по́мощь уже́ е́дет.|Zachovejte klid, pomoc už jede.
        Не пережива́йте, мы разберёмся.|Netrapte se, vyřešíme to.`) },

      { name: 'Názor a reakce', items: T(`
        Мне ка́жется, э́то хоро́ший план.|Zdá se mi, že je to dobrý plán.
        Я согла́сен с твои́м мне́нием.|Souhlasím s tvým názorem.
        Я в э́том не уве́рен.|Tím si nejsem jistý.
        Скоре́е всего́, ты прав.|Nejspíš máš pravdu.
        А что ты ду́маешь об э́том?|A co si o tom myslíš ty?
        Мно́гое зави́сит от ситуа́ции.|Hodně záleží na situaci.
        Мне нра́вится э́та иде́я.|Ten nápad se mi líbí.
        Я про́тив э́того предложе́ния.|Jsem proti tomuhle návrhu.
        Мо́жет быть, но я сомнева́юсь.|Možná, ale pochybuju.
        Серьёзно? Ты не шу́тишь?|Vážně? Neděláš si legraci?
        Вот э́то да!|To je teda něco!
        Не мо́жет быть!|To není možné!
        Как жаль!|To je škoda!`) },

      { name: 'Obchody a služby', items: T(`
        Э́та вещь мне не подошла́.|Tahle věc mi nesedla.
        Мо́жно верну́ть де́ньги за поку́пку?|Můžu dostat peníze za nákup zpět?
        У меня́ сохрани́лся чек.|Mám schovanou účtenku.
        Гара́нтия ещё де́йствует?|Platí ještě záruka?
        Где обме́нивают валю́ту?|Kde se mění měna?
        Ско́лько рубле́й даю́т за э́вро?|Kolik rublů dávají za euro?
        Мне ну́жна стри́жка покоро́че.|Potřebuju kratší sestřih.
        Сде́лайте, пожа́луйста, коро́че с боко́в.|Zkraťte to prosím po stranách.
        Мне ну́жно отпра́вить письмо́ за грани́цу.|Potřebuju poslat dopis do zahraničí.
        Ремо́нт займёт мно́го вре́мени?|Zabere oprava hodně času?
        Зака́з бу́дет гото́в к пя́тнице?|Bude objednávka hotová do pátku?
        Вы стои́те в о́череди?|Stojíte ve frontě?`) },

      { name: 'Častá slovní spojení', items: T(`
        принима́ть лека́рство|užívat lék
        принима́ть уча́стие|účastnit se
        де́лать дома́шнее зада́ние|dělat domácí úkol
        бра́ть уро́ки|chodit na hodiny
        уделя́ть внима́ние|věnovat pozornost
        име́ть значе́ние|mít význam
        проводи́ть о́тпуск|trávit dovolenou
        теря́ть ключи́|ztrácet klíče
        е́хать на авто́бусе|jet autobusem
        игра́ть в футбо́л|hrát fotbal
        сдержа́ть обеща́ние|dodržet slib
        находи́ть вре́мя|najít si čas`) },
    ],
  });
})();
