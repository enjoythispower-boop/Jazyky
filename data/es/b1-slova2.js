/* Španělština B1 – další slovíčka: bydlení, technika, lidé, volný čas, úřady a latinskoamerické výrazy */
(function () {
  const { T } = JZ;

  JZ.add('es', 'b1', {
    vocab: [
      { name: 'Ubytování a hostel', words: T(`
        la cama|postel
        el colchón|matrace
        el cuarto privado|soukromý pokoj
        la llave|klíč
        la tarjeta de acceso|přístupová karta
        la planta baja|přízemí
        el ascensor / el elevador (LatAm)|výtah
        la escalera|schodiště; žebřík
        el balcón|balkon
        la terraza|terasa
        la cocina compartida|společná kuchyně
        la sala común|společenská místnost
        el jardín|zahrada
        la piscina / la alberca (MX)|bazén
        el depósito|záloha; vratná kauce
        pagar por adelantado|zaplatit předem
        incluir|zahrnovat
        la vista al mar|výhled na moře
        cerca del centro|blízko centra
        el barrio|čtvrť
        el agua potable|pitná voda
        la ducha|sprcha
        el inodoro|záchod; toaleta
        el papel higiénico|toaletní papír
        el jabón|mýdlo`) },


      { name: 'Telefon a internet', words: T(`
        el teléfono|telefon
        la llamada|hovor
        el número de teléfono|telefonní číslo
        el mensaje de texto|textová zpráva
        el correo electrónico|e-mail
        el usuario / la usuaria|uživatel; uživatelka
        iniciar sesión|přihlásit se
        cerrar sesión|odhlásit se
        la conexión|připojení; spojení
        sin conexión|bez připojení
        el wifi|wifi
        la velocidad|rychlost
        lento/a|pomalý
        rápido/a|rychlý
        la memoria|paměť
        el archivo|soubor
        el enlace|odkaz
        el sitio web|webová stránka
        la búsqueda|vyhledávání
        la actualización|aktualizace
        los audífonos (LatAm)|sluchátka
        el cable|kabel
        el adaptador|adaptér; redukce
        la cobertura|pokrytí signálem`) },


      { name: 'Povaha a vlastnosti', words: T(`
        listo/a|chytrý; připravený
        inteligente|inteligentní
        creativo/a|kreativní
        sociable|společenský
        callado/a|tichý; mlčenlivý
        hablador/a|hovorný; upovídaný
        ordenado/a|pořádkumilovný
        desordenado/a|nepořádný
        puntual|dochvilný
        sincero/a|upřímný
        directo/a|přímý
        amigable|přátelský
        egoísta|sobecký
        envidioso/a|závistivý
        humilde|skromný; pokorný
        ambicioso/a|cílevědomý; ambiciózní
        independiente|samostatný; nezávislý
        flexible|flexibilní; přizpůsobivý
        estricto/a|přísný
        comprensivo/a|chápavý
        sensible|citlivý
        práctico/a|praktický
        aventurero/a|dobrodružný
        cuidadoso/a|opatrný; pečlivý`) },

      { name: 'Čas a frekvence', words: T(`
        hoy|dnes
        ayer|včera
        mañana|zítra; ráno
        la semana pasada|minulý týden
        la semana que viene|příští týden
        el año pasado|minulý rok
        el próximo año|příští rok
        temprano|brzy
        siempre|vždy
        nunca|nikdy
        a veces|někdy; občas
        cada día|každý den
        una vez|jednou
        otra vez|znovu; ještě jednou
        tarde|pozdě; odpoledne
        de inmediato|okamžitě
        el fin de semana|víkend
        la medianoche|půlnoc`) },

      { name: 'Volný čas a sport', words: T(`
        el deporte|sport
        el fútbol|fotbal
        el baloncesto / el básquetbol (LatAm)|basketbal
        el béisbol|basebal
        la pelota|míč; míček
        el estadio|stadion
        el árbitro / la árbitra|rozhodčí
        el aficionado / la aficionada|fanoušek; fanynka
        el campeonato|mistrovství; šampionát
        la liga|liga
        entrenar|trénovat
        el entrenamiento|trénink
        correr|běhat
        caminar|chodit pěšky; procházet se
        nadar|plavat
        la playa|pláž
        tomar el sol|opalovat se
        la fogata|táborák
        bailar|tančit
        cantar|zpívat
        tocar la guitarra|hrát na kytaru
        el concierto|koncert
        el cine|kino
        la película|film`) },

      { name: 'Kultura a památky', words: T(`
        la historia|historie; příběh
        el museo|muzeum
        la plaza principal|hlavní náměstí
        el centro histórico|historické centrum
        la iglesia|kostel
        la capilla|kaple
        el palacio|palác
        el castillo|hrad; zámek
        la fortaleza|pevnost
        el puente|most
        la muralla|hradby
        el monumento|památka; pomník
        la estatua|socha
        la pintura|malba; obraz
        la escultura|socha; sochařství
        la música tradicional|tradiční hudba
        la danza|tanec
        el festival|festival
        la celebración|oslava
        el desfile|průvod; přehlídka
        la religión|náboženství
        el pueblo|vesnice; městečko; lid
        la capital|hlavní město
        el gobierno|vláda
        la cerámica|keramika`) },

      { name: 'Úřady, banka a bezpečnost', words: T(`
        el documento|doklad; dokument
        la identificación|průkaz totožnosti; identifikace
        el permiso|povolení
        el trámite|úřední vyřízení; formalita
        el policía / la policía|policista; policistka
        la patrulla|hlídka; policejní vůz
        el delito|trestný čin
        la víctima|oběť
        el testigo / la testigo|svědek; svědkyně
        el banco|banka
        el cajero automático|bankomat
        la tarjeta de débito|debetní karta
        el límite de retiro|limit výběru
        la clave|PIN; heslo
        el saldo|zůstatek
        la transferencia|převod
        depositar|vložit peníze
        el tipo de cambio|směnný kurz
        la divisa|deviza; zahraniční měna
        el seguro de viaje|cestovní pojištění
        la emergencia|nouzová situace
        evitar|vyhýbat se
        la copia del pasaporte|kopie pasu`) },


      { name: 'Ve městě a na silnici', words: T(`
        la calle|ulice
        la cuadra (LatAm)|blok domů; úsek ulice
        la luz verde|zelená na semaforu
        el paso peatonal|přechod pro chodce
        la parada de taxis|stanoviště taxi
        pedir un taxi|objednat si taxi
        el chofer (LatAm)|řidič
        el precio fijo|pevná cena
        el punto de referencia|orientační bod
        la zona|zóna; oblast
        el centro|centrum
        las afueras|okraj města
        la autopista|dálnice
        la curva|zatáčka
        el bache|výtluk
        el tope (MX)|zpomalovací práh
        el carril|jízdní pruh
        la licencia de manejo (MX)|řidičský průkaz
        la placa (LatAm)|poznávací značka
        la llanta ponchada (MX)|píchnutá pneumatika`) },

      { name: 'Slovesa každodenního života', words: T(`
        abrir|otevřít
        cerrar|zavřít
        poner|dát; položit
        quitar|odstranit; sundat
        traer|přinést; přivézt
        enviar|poslat
        recibir|dostat; přijmout
        buscar|hledat
        encontrar|najít; potkat
        empezar / comenzar|začít
        terminar|skončit; dokončit
        seguir|pokračovat; následovat
        detenerse|zastavit se
        esperar|čekat; doufat
        ayudar|pomoci
        necesitar|potřebovat`) },

      { name: 'Konverzační reakce', words: T(`
        ¡Claro!|Jasně!
        ¡Perfecto!|Perfektní!
        ¡Genial!|Skvělé!
        ¡Increíble!|Neuvěřitelné!
        ¡Qué bueno!|To je dobře!
        ¡Qué mal!|To je špatně!
        ¡Suerte!|Hodně štěstí!
        ¡Salud!|Na zdraví!
        ¡Provecho! (MX)|Dobrou chuť!
        Perdón.|Promiňte.
        Lo siento.|Je mi to líto.
        Muchas gracias.|Mockrát děkuji.
        De nada.|Není zač.
        ¿De verdad?|Opravdu?
        ¿Seguro?|Určitě?
        ¿Y luego?|A potom?
        ¡Vamos!|Jdeme; pojďme!
        ¡Espérame!|Počkej na mě!
        ¡Apúrate! (LatAm)|Pospěš si!
        Cálmate.|Uklidni se.
        No hay problema.|Není problém.
        Está bien.|Dobře; je to v pořádku.
        Yo también.|Já také.
        Yo tampoco.|Já také ne.`) },

      { name: 'Latinskoamerické výrazy', words: T(`
        el chamaco / la chamaca (MX)|dítě; kluk; holka
        el morro / la morra (MX)|kluk; holka hovorově
        la neta (MX)|pravda; fakt
        ¡No manches! (MX)|To snad ne; no nekecej!
        ¡Sale! (MX)|Dobře; platí!
        el antro (MX)|bar; klub
        la chela (MX)|pivo hovorově
        la torta (MX)|sendvič v Mexiku
        la fonda (MX)|malá levná restaurace
        el tianguis (MX)|pouliční trh
        la tienda de abarrotes (MX)|obchod s potravinami
        el pesero (MX)|městský mikrobus
        la colonia (MX)|městská čtvrť
        el zócalo (MX)|hlavní náměstí
        el malecón|nábřeží; promenáda u moře
        el subte (AR)|metro v Buenos Aires
        el kiosco (AR)|trafika; malý obchod
        la pulpería (Centroamérica)|malý vesnický obchod
        la hamaca|houpací síť
        la finca|farma; statek
        el cenote (MX)|cenote; zatopená jeskyně
        el compa (MX)|kámoš
        chido/a (MX)|super; skvělý
        buena onda (MX)|fajn; v pohodě
        hacer paro (MX)|pomoci; udělat laskavost`) },

      { name: 'Příroda a výlety', words: T(`
        el río|řeka
        el lago|jezero
        el mar|moře
        la costa|pobřeží
        la isla|ostrov
        la montaña|hora
        el valle|údolí
        el bosque|les
        el desierto|poušť
        la arena|písek
        la roca|skála; kámen
        el árbol|strom
        la flor|květina
        la mariposa|motýl
        el mosquito|komár
        la serpiente|had
        el mono|opice
        la tormenta|bouřka
        la nube|mrak
        la linterna|baterka; svítilna`) },

      { name: 'Vaření a domácnost', words: T(`
        la cocina|kuchyně; vaření
        el refrigerador / el refri (MX)|lednice
        la estufa (LatAm)|sporák
        el horno|trouba
        el plato|talíř; jídlo
        el vaso|sklenice
        la taza|hrnek; šálek
        la cuchara|lžíce
        el tenedor|vidlička
        el cuchillo|nůž
        cortar|krájet; řezat
        mezclar|míchat; smíchat
        agregar|přidat
        el ingrediente|ingredience
        la sal|sůl
        el azúcar|cukr
        el aceite|olej
        los frijoles (MX)|fazole
        el aguacate / la palta (AR, CL, PE)|avokádo
        el tomate / el jitomate (MX)|rajče
        picante|pálivý; ostrý`) },

    ],
  });
})();
