/* Španělština B1+ – fráze: diskuse, zdvořilé prosby, stížnosti a ustálená spojení */
(function () {
  const { T } = JZ;

  JZ.add('es', 'b1p', {
    phrases: [
      { name: 'Diskuse a názor', items: T(`
        Yo no estoy tan seguro de eso.|Tím si nejsem tak jistý.
        Tampoco hay que exagerar.|Zase to není třeba přehánět.
        En parte estoy de acuerdo contigo.|Částečně s tebou souhlasím.
        Es cierto, pero no del todo.|To je pravda, ale ne úplně.
        Todo depende del punto de vista.|Všechno záleží na úhlu pohledu.
        Nunca lo había visto desde ese ángulo.|Nikdy jsem se na to nedíval z tohohle úhlu.
        Eso no viene al caso.|To s tím nesouvisí.
        No me termina de convencer tu idea.|Tvůj nápad mě úplně nepřesvědčil.
        Creo que me expliqué mal.|Myslím, že jsem se špatně vyjádřil.
        Quizás tengas parte de razón.|Možná máš částečně pravdu.
        El problema está en otra parte.|Problém je někde jinde.
        Si lo piensas bien, no es tan mala idea.|Když si to dobře promyslíš, není to tak špatný nápad.`) },

      { name: 'Zdvořilé prosby a návrhy', items: T(`
        ¿Te molestaría acompañarme un momento?|Vadilo by ti na chvíli jít se mnou?
        ¿Sería posible cambiar la fecha?|Bylo by možné změnit termín?
        ¿Qué te parece si salimos más temprano?|Co kdybychom vyrazili dřív?
        ¿Y si mejor lo hablamos en persona?|A co si o tom raději promluvit osobně?
        Sería conveniente que reserváramos hoy.|Bylo by vhodné, abychom rezervovali ještě dnes.
        Te agradecería mucho tu ayuda.|Byl bych ti za pomoc moc vděčný.
        ¿Podría hablar un poco más bajo, por favor?|Mohl byste prosím mluvit trochu tišeji?
        Si no le importa, me siento aquí.|Jestli vám to nevadí, sednu si sem.
        ¿Me podrías pasar la sal, por favor?|Podal bys mi prosím sůl?
        Prefiero no opinar sobre eso.|Raději se k tomu nebudu vyjadřovat.
        ¿Te viene bien el sábado por la mañana?|Hodí se ti sobota dopoledne?
        Llámame cuando tengas un momento.|Zavolej mi, až budeš mít chvíli.`) },

      { name: 'Stížnosti a reklamace', items: T(`
        Vengo a presentar una queja.|Jdu podat stížnost.
        Me trajeron un platillo equivocado.|Přinesli mi jiné jídlo, než jsem objednal.
        En la cuenta aparece un cargo de más.|Na účtu je položka navíc.
        Me cobraron un servicio que no recibí.|Naúčtovali mi službu, kterou jsem nedostal.
        El producto llegó dañado.|Výrobek dorazil poškozený.
        Quisiera un reembolso completo.|Chtěl bych vrátit celou částku.
        ¿Puedo hablar con la persona encargada?|Můžu mluvit s odpovědnou osobou?
        Nadie me ha atendido todavía.|Ještě se mi nikdo nevěnoval.
        Ya es la segunda vez que ocurre.|Už se to stalo podruhé.
        Así no se puede trabajar.|Takhle se pracovat nedá.
        ¿Cómo piensan resolverlo?|Jak to hodláte vyřešit?
        Espero una respuesta lo antes posible.|Očekávám odpověď co nejdříve.`) },

      { name: 'Podpora a soucit', items: T(`
        Siento mucho lo que pasó.|Moc mě mrzí, co se stalo.
        Puedes contar conmigo para lo que sea.|Můžeš se mnou počítat, ať je to cokoliv.
        Ánimo, las cosas van a mejorar.|Hlavu vzhůru, věci se zlepší.
        Me da mucho gusto verte así.|Mám velkou radost, že tě takhle vidím.
        No te preocupes, no me ofendí.|Neboj, neurazil jsem se.
        Si necesitas desahogarte, te escucho.|Jestli se potřebuješ vypovídat, poslouchám.
        Respira hondo y tómalo con calma.|Zhluboka se nadechni a ber to v klidu.
        Sé exactamente cómo te sientes.|Přesně vím, jak se cítíš.
        ¡Qué mala onda!|To je teda smůla! (mex. hovorově)
        No estás solo en esto.|Nejsi v tom sám.
        Hiciste un trabajo excelente.|Odvedl jsi skvělou práci.
        Te mereces todo lo bueno.|Zasloužíš si všechno dobré.
        Te acompaño en tu dolor.|Upřímnou soustrast. (doslova: jsem s tebou v tvé bolesti)`) },

      { name: 'V práci a na úřadě', items: T(`
        ¿Qué requisitos piden para este trámite?|Jaké požadavky jsou pro tohle vyřízení?
        ¿Firmo en la primera página?|Podepisuju se na první straně?
        ¿En cuántos días estará listo?|Za kolik dní to bude hotové?
        ¿Es necesario sacar cita antes?|Je nutné se předem objednat? (sacar cita = mex. objednat se)
        Vengo por la renovación de mi licencia.|Jdu si obnovit řidičák.
        Todavía me falta una copia de mi identificación.|Ještě mi chybí kopie dokladu totožnosti.
        ¿Se puede pagar en línea?|Dá se platit online?
        Le escribo para confirmar nuestra cita.|Píšu vám, abych potvrdil naši schůzku.
        ¿Podríamos posponer la junta para el lunes?|Mohli bychom poradu odložit na pondělí? (junta = mex. porada)
        Te lo entrego a más tardar el miércoles.|Předám ti to nejpozději ve středu.
        Esta semana tengo la agenda llena.|Tenhle týden mám diář plný.
        ¿Me lo podría repetir con otras palabras?|Mohl byste mi to zopakovat jinými slovy?
        Quedo atento a sus comentarios.|Budu čekat na vaše připomínky. (v e-mailu)`) },

      { name: 'Bydlení a domácnost', items: T(`
        Busco un cuarto cerca del centro.|Hledám pokoj blízko centra.
        ¿La renta incluye agua y luz?|Je v nájmu voda a elektřina?
        ¿Cuántos meses de depósito piden?|Kolik měsíců kauce požadujete?
        La estufa no enciende.|Sporák nejde zapnout.
        Hay una gotera en el techo.|Ze stropu kape voda.
        ¿Cuándo puede venir el plomero?|Kdy může přijít instalatér? (plomero = mex. instalatér)
        El vecino de arriba hace fiestas seguido.|Soused nahoře často pořádá večírky.
        ¿A quién le toca lavar los platos hoy?|Kdo má dnes řadu s mytím nádobí?
        Esta noche yo preparo la cena.|Dnes večer vařím já.
        ¿Dónde están los contenedores de basura?|Kde jsou kontejnery na odpad?
        Nos quedamos sin luz toda la tarde.|Celé odpoledne jsme byli bez proudu.
        El próximo mes cambio de departamento.|Příští měsíc měním byt.`) },

      { name: 'Slovní spojení se slovesy', items: T(`
        darse cuenta de algo|uvědomit si něco
        echar la culpa a alguien|svádět vinu na někoho
        llevarse bien con alguien|vycházet s někým dobře
        guardar silencio|mlčet
        hacer un esfuerzo|vynaložit úsilí
        dar a conocer|zveřejnit; dát ve známost
        echarse para atrás|ustoupit; rozmyslet si to (mex.)
        quedarse sin dinero|zůstat bez peněz
        sacar conclusiones|vyvozovat závěry
        poner en duda|zpochybňovat
        cambiar de tema|změnit téma
        hacer un viaje|podniknout cestu
        dar un consejo|dát radu
        llevar a cabo|uskutečnit; provést
        romper una promesa|porušit slib`) },

      { name: 'Společenské situace', items: T(`
        ¡Hace años que no nos vemos!|Roky jsme se neviděli!
        ¿En qué andas últimamente?|Co v poslední době děláš?
        ¿Cómo te ha ido en tu nuevo empleo?|Jak se ti daří v novém zaměstnání?
        Siéntete como en tu casa.|Chovej se jako doma.
        ¿Quieres que te prepare un café?|Chceš, abych ti připravil kávu?
        Te lo agradezco, pero ya comí.|Děkuju, ale už jsem jedl.
        ¡Salud!|Na zdraví! (při přípitku i po kýchnutí)
        Ya se me hizo tarde, me voy.|Už je pozdě, jdu.
        Mándale saludos a tu mamá.|Pozdravuj maminku.
        ¡Pásala muy bien!|Užij si to moc!
        ¡Cuídate mucho!|Opatruj se moc!
        A ver cuándo nos volvemos a reunir.|Snad se brzy zase sejdeme.`) },
    ],
  });
})();
