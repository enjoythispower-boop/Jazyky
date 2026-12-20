/* Ruština A1 – fráze: hotové věty z běžných situací (přízvuk je vyznačen) */
(function () {
  const { T } = JZ;

  JZ.add('ru', 'a1', {
    phrases: [
      { name: 'Seznámení', items: T(`
        Здра́вствуйте!|Dobrý den! (formálně)
        Меня́ зову́т Э́рик.|Jmenuji se Erik.
        А как ва́ше и́мя?|A jaké je vaše jméno?
        Я живу́ в Пра́ге.|Bydlím v Praze.
        Вы живёте здесь?|Bydlíte tady?
        Я студе́нт.|Jsem student.
        Я рабо́таю учи́телем.|Pracuji jako učitel.
        Вы зна́ете неме́цкий язы́к?|Umíte německy?
        Я то́лько учу́сь говори́ть по-ру́сски.|Teprve se učím mluvit rusky.
        Мне два́дцать семь лет.|Je mi dvacet sedm let.
        Э́то моя́ сестра́.|Tohle je moje sestra.
        О́чень прия́тно познако́миться!|Moc mě těší! (při seznámení)`) },

      { name: 'V kavárně a restauraci', items: T(`
        У вас есть свобо́дный сто́лик?|Máte volný stolek?
        Мо́жно сесть у окна́?|Můžu si sednout k oknu?
        Принеси́те, пожа́луйста, меню́.|Přineste prosím jídelní lístek.
        Како́й суп сего́дня?|Jaká polévka je dnes?
        Я хочу́ заказа́ть па́сту.|Chci si objednat těstoviny.
        Мне сала́т без лу́ка, пожа́луйста.|Pro mě salát bez cibule, prosím.
        Ко́фе без молока́, пожа́луйста.|Kávu bez mléka, prosím.
        Мо́жно стака́н воды́?|Můžu dostat sklenici vody?
        В э́том блю́де есть пе́рец?|Je v tomhle jídle pepř?
        Я не ем ры́бу.|Nejím ryby.
        Принеси́те ещё оди́н чай, пожа́луйста.|Přineste prosím ještě jeden čaj.
        Рассчита́йте нас, пожа́луйста.|Účet pro nás, prosím.
        Вы принима́ете ка́рты?|Berete karty?`) },

      { name: 'V obchodě', items: T(`
        Что э́то тако́е?|Co je tohle?
        Ско́лько сто́ит э́та ку́ртка?|Kolik stojí tahle bunda?
        Покажи́те мне э́ти ту́фли.|Ukažte mi tyhle boty.
        У вас есть хлеб?|Máte chleba?
        Да́йте мне буты́лку воды́.|Dejte mi láhev vody.
        Мне ну́жен разме́р ме́ньше.|Potřebuju menší velikost.
        Мо́жно посмотре́ть э́то бли́же?|Můžu si to prohlédnout zblízka?
        Э́то мне подхо́дит.|Tohle mi sedí.
        Где здесь приме́рочная?|Kde je tu zkušební kabinka?
        Я заплачу́ нали́чными.|Zaplatím hotově.
        Во ско́лько открыва́ется магази́н?|V kolik otevírá obchod?
        Спаси́бо, мне ничего́ не ну́жно.|Děkuju, nic nepotřebuju.`) },

      { name: 'Cesta a doprava', items: T(`
        Где нахо́дится вокза́л?|Kde je nádraží?
        Как дойти́ до це́нтра?|Jak dojdu do centra?
        Э́та у́лица ведёт к мо́рю?|Vede tahle ulice k moři?
        Поверни́те нале́во за мосто́м.|Zahněte doleva za mostem.
        До ста́нции ещё далеко́?|Je to ještě daleko ke stanici?
        На како́м авто́бусе е́хать в аэропо́рт?|Kterým autobusem se jede na letiště?
        Биле́ты продаю́тся здесь?|Prodávají se jízdenky tady?
        Мне ну́жен биле́т до Каза́ни.|Potřebuju jízdenku do Kazaně.
        По́езд уже́ ушёл?|Už vlak odjel?
        Вы выхо́дите на сле́дующей остано́вке?|Vystupujete na příští zastávce?
        Я не зна́ю э́тот го́род.|Neznám tohle město.
        Остано́вите у сле́дующего перекрёстка, пожа́луйста.|Zastavte prosím u příští křižovatky.`) },

      { name: 'V hotelu', items: T(`
        Здра́вствуйте, у меня́ зака́зан но́мер.|Dobrý den, mám objednaný pokoj.
        Есть но́мер на две но́чи?|Máte pokoj na dvě noci?
        Ско́лько сто́ит но́мер с за́втраком?|Kolik stojí pokoj se snídaní?
        За́втрак подаю́т в рестора́не?|Podává se snídaně v restauraci?
        Где нахо́дится лифт?|Kde je výtah?
        Напиши́те паро́ль от интерне́та.|Napište mi heslo na internet.
        В ва́нной нет полоте́нец.|V koupelně nejsou ručníky.
        Телеви́зор не включа́ется.|Televize se nezapíná.
        Мо́жно оста́вить чемода́н здесь до ве́чера?|Můžu si tu nechat kufr do večera?
        Принеси́те ещё одну́ поду́шку, пожа́луйста.|Přineste prosím ještě jeden polštář.
        Как заказа́ть такси́ на у́тро?|Jak si objednám taxi na ráno?
        Во ско́лько ну́жно вы́ехать из но́мера?|V kolik musím opustit pokoj?`) },

      { name: 'Když nerozumím', items: T(`
        Повтори́те, пожа́луйста, ещё раз.|Zopakujte to prosím ještě jednou.
        Я не всё по́нял.|Nerozuměl jsem všemu.
        Что зна́чит э́то сло́во?|Co znamená tohle slovo?
        Как сказа́ть э́то по-че́шски?|Jak se to řekne česky?
        Прочита́йте э́то по бу́квам.|Přečtěte to po písmenkách.
        Покажи́те э́то на ка́рте.|Ukažte mi to na mapě.
        Я то́лько начина́ю учи́ть ру́сский.|Teprve začínám učit se rusky.
        Говори́те про́стыми слова́ми, пожа́луйста.|Mluvte prosím jednoduše.
        Вы мо́жете написа́ть э́то?|Můžete to napsat?
        Я слы́шал, но не по́нял.|Slyšel jsem to, ale nerozuměl.
        Объясни́те ещё раз, пожа́луйста.|Vysvětlete to prosím ještě jednou.
        Э́то сло́во но́вое для меня́.|Tohle slovo je pro mě nové.`) },

      { name: 'Prosby, díky a omluvy', items: T(`
        Подержи́те дверь, пожа́луйста.|Podržte prosím dveře.
        Мо́жно зада́ть вопро́с?|Můžu se na něco zeptat?
        Не могли́ бы вы откры́ть окно́?|Nemohl byste otevřít okno?
        Огро́мное спаси́бо за всё!|Obrovské díky za všechno!
        Благодарю́ вас от всей души́.|Děkuju vám z celého srdce.
        Вы мне о́чень помогли́.|Moc jste mi pomohl.
        Извини́те, что я опозда́л.|Promiňte, že jsem přišel pozdě.
        Прости́те меня́, пожа́луйста.|Odpusťte mi, prosím.
        Не беспоко́йтесь, ничего́ стра́шного.|Nedělejte si starosti, nic se nestalo.
        Переда́йте, пожа́луйста, хлеб.|Podejte prosím chleba.
        Мо́жно сесть ря́дом с ва́ми?|Můžu si sednout vedle vás?
        Пропусти́те меня́, пожа́луйста.|Pusťte mě prosím projít.`) },

      { name: 'Schůzky a plány', items: T(`
        У тебя́ есть пла́ны на ве́чер?|Máš plány na večer?
        Дава́й встре́тимся в суббо́ту.|Sejdeme se v sobotu.
        Встре́тимся у входа́ в парк?|Sejdeme se u vchodu do parku?
        В во́семь ве́чера тебе́ удо́бно?|Hodí se ti v osm večer?
        Договори́лись, до за́втра!|Platí, tak zítra!
        Пойдём гуля́ть по го́роду?|Půjdeme se projít po městě?
        У меня́ сего́дня мно́го дел.|Dnes mám hodně práce.
        Я задержу́сь на де́сять мину́т.|Zdržím se o deset minut.
        Я уже́ вы́шел из до́ма.|Už jsem vyšel z domu.
        Я жду тебя́ у кафе́.|Čekám na tebe u kavárny.
        Напиши́ мне ве́чером.|Napiš mi večer.
        Мне уже́ ну́жно идти́.|Už musím jít.`) },

      { name: 'Každý den', items: T(`
        Я просыпа́юсь в во́семь.|Probouzím se v osm.
        Я е́ду на рабо́ту на метро́.|Jedu do práce metrem.
        Я верну́лся домо́й по́здно.|Vrátil jsem se domů pozdě.
        Я хочу́ спать.|Chce se mi spát.
        Я гото́влю за́втрак до́ма.|Připravuju snídani doma.
        Я пью ко́фе у́тром.|Ráno piju kávu.
        Сего́дня понеде́льник?|Je dnes pondělí?
        Уже́ во́семь часо́в?|Už je osm hodin?
        Сего́дня идёт дождь.|Dnes prší.
        На у́лице ве́трено.|Venku fouká vítr.
        У меня́ сего́дня выходно́й.|Dnes mám volno.
        Мне ну́жно купи́ть проду́кты.|Musím koupit potraviny.`) },
    ],
  });
})();
