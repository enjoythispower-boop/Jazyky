/* Španělština B1+ – slovíčka (1/2): názory, vyprávění, vztahy, práce, studium, peníze */
(function () {
  const { T } = JZ;

  JZ.add('es', 'b1p', {
    vocab: [
      { name: 'Vyjádřit názor', words: T(`
        a mi juicio|podle mého úsudku
        en lo personal|osobně
        considero que…|myslím že…
        me parece que…|zdá se mi že…
        tengo la impresión de que…|mám dojem že…
        estoy convencido/a de que…|jsem přesvědčený že…
        no estoy seguro/a de que…|nejsem si jistý že…
        la perspectiva|perspektiva; pohled
        el criterio|úsudek; kritérium
        juzgar|posuzovat; soudit
        cuestionar|zpochybňovat
        refutar|vyvracet
        respaldar una idea|podpořit myšlenku
        el consenso|shoda; konsenzus
        el desacuerdo|neshoda
        llegar a un acuerdo|dohodnout se
        cambiar de opinión|změnit názor
        aferrarse a una idea|držet se myšlenky
        en cambio|naproti tomu
        por el contrario|naopak
        de hecho|vlastně; ve skutečnosti
        en todo caso|v každém případě
        al menos|alespoň
        ¿Estás de acuerdo?|Souhlasíš?
        Depende.|To záleží.`) },

      { name: 'Vyprávění příběhu', words: T(`
        aquella noche|tamtu noc
        una mañana|jednoho rána
        al principio|na začátku
        en medio de|uprostřed
        de repente|náhle
        sin previo aviso|bez předchozího varování
        en ese instante|v tom okamžiku
        horas más tarde|o několik hodin později
        a la semana siguiente|následující týden
        antes de que amaneciera|než se rozednilo
        mientras tanto|mezitím
        para entonces|do té doby
        desde aquel día|od onoho dne
        con el tiempo|postupem času
        gradualmente|postupně
        el desenlace|rozuzlení
        la escena|scéna
        el protagonista / la protagonista|hlavní postava
        relatar|líčit; vyprávět
        recordar con detalle|podrobně si pamatovat
        olvidar por completo|úplně zapomenout
        me acuerdo de que…|pamatuji si že…
        Imagínate que…|Představ si že…
        Y para colmo…|A aby toho nebylo málo…
        Todo salió bien.|Všechno dobře dopadlo.`) },

      { name: 'Láska a přátelství', words: T(`
        el flechazo|láska na první pohled
        la pareja|pár; partner
        convivir|žít spolu
        el noviazgo|chození; známost
        el/la novio/a|přítel; přítelkyně
        la boda|svatba
        el matrimonio|manželství
        la luna de miel|svatební cesta
        la confianza|důvěra
        confiar en alguien|důvěřovat někomu
        la lealtad|věrnost; loajalita
        traicionar|zradit
        la traición|zrada
        el abrazo|objetí
        abrazar|obejmout
        el beso|polibek
        extrañar a alguien (LatAm)|stýskat se po někomu
        la distancia|vzdálenost
        a distancia|na dálku
        reconciliarse|usmířit se
        la discusión|hádka; diskuse
        discutir|hádat se; diskutovat
        llevarse bien|dobře spolu vycházet
        tener química|mít mezi sebou jiskru; rozumět si`) },

      { name: 'Práce a kariéra', words: T(`
        la jornada laboral|pracovní den; směna
        el turno nocturno|noční směna
        la nómina|výplatní páska; mzda
        el aguinaldo (MX)|vánoční bonus; třináctý plat
        las prestaciones (MX)|zaměstnanecké benefity
        el sindicato|odbory
        la vacante|volné místo
        postularse (LatAm)|hlásit se na pozici
        la carta de presentación|motivační dopis
        la recomendación|doporučení
        el jefe / la jefa|šéf; šéfová
        el/la colega|kolega; kolegyně
        el equipo de trabajo|pracovní tým
        la reunión|schůzka; porada
        el proyecto|projekt
        el pendiente (MX)|nevyřízená záležitost
        cumplir una meta|splnit cíl
        la meta|cíl
        el rendimiento|výkon
        la capacitación (LatAm)|školení; odborná příprava
        capacitarse|školit se; vzdělávat se v oboru
        emprender|podnikat; pustit se do podnikání
        el emprendimiento (LatAm)|podnikání; podnikatelský projekt
        el negocio|podnik; obchod
        la quiebra|bankrot; úpadek`) },

      { name: 'Studium a vzdělání', words: T(`
        la universidad|univerzita
        el campus|kampus
        el plan de estudios|studijní plán
        el semestre|semestr
        el cuatrimestre|čtyřměsíční semestr
        la colegiatura (MX)|školné
        la inscripción|zápis; přihláška
        el/la estudiante de intercambio|výměnný student; výměnná studentka
        el intercambio académico|akademická výměna
        la tesis|diplomová práce; disertace
        el ensayo|esej
        la bibliografía|bibliografie; seznam literatury
        citar una fuente|citovat zdroj
        la fuente|zdroj
        el resumen|shrnutí; souhrn
        subrayar|podtrhnout; zdůraznit
        tomar notas|dělat si poznámky
        la clase en línea|online hodina
        el aula|učebna
        el laboratorio|laboratoř
        el servicio social (MX)|povinná praxe ve veřejném sektoru
        el diploma|diplom
        el promedio (LatAm)|průměr známek
        sacar buenas notas|mít dobré známky
        el aprendizaje|učení; osvojování`) },

      { name: 'Peníze a ekonomika', words: T(`
        el ingreso|příjem
        ahorrar|šetřit; spořit
        la cuenta bancaria|bankovní účet
        la tarjeta de crédito|kreditní karta
        la tarjeta de débito|debetní karta
        el cajero automático|bankomat
        retirar efectivo|vybrat hotovost
        el efectivo|hotovost
        la transferencia|převod
        pagar a plazos|platit na splátky
        la mensualidad|měsíční splátka
        el interés|úrok; zájem
        la tasa de interés|úroková sazba
        el tipo de cambio|směnný kurz
        la moneda|měna; mince
        el billete|bankovka; lístek
        el recibo|účtenka; potvrzení
        la propina|spropitné
        el descuento|sleva
        la devolución|vrácení peněz
        la oferta|nabídka; akční nabídka
        carísimo/a|strašně drahý`) },

      { name: 'Média a internet', words: T(`
        el periódico|noviny
        la revista|časopis
        el canal de televisión|televizní kanál
        la emisora de radio|rozhlasová stanice
        el noticiero (LatAm)|zprávy; zpravodajství
        la portada|titulní strana; obálka
        el reportaje|reportáž
        el documental|dokumentární film
        la serie|seriál
        el episodio|díl; epizoda
        la temporada|sezóna; řada seriálu
        el/la suscriptor/a|předplatitel; předplatitelka
        suscribirse a|předplatit si; odebírat
        el contenido|obsah
        el perfil|profil
        la cuenta verificada|ověřený účet
        el mensaje directo|přímá zpráva
        la historia (en redes)|příběh na sociálních sítích
        el en vivo|živé vysílání
        la desinformación|dezinformace
        comprobar un dato|ověřit údaj
        el medio de comunicación|sdělovací prostředek`) },

      { name: 'Životní prostředí', words: T(`
        el clima|klima; počasí
        la temperatura|teplota
        la lluvia ácida|kyselý déšť
        el humo|kouř
        el smog|smog
        la calidad del aire|kvalita ovzduší
        el agua potable|pitná voda
        la escasez de agua|nedostatek vody
        el bosque|les
        la selva|džungle; prales
        el árbol|strom
        plantar árboles|sázet stromy
        la fauna|živočišstvo
        la flora|rostlinstvo
        el hábitat|přirozené prostředí; habitat
        la biodiversidad|biodiverzita
        el panel solar|solární panel
        la energía eólica|větrná energie
        el molino de viento|větrná turbína; větrný mlýn
        el combustible fósil|fosilní palivo
        la gasolina|benzín
        el diésel|nafta
        reducir emisiones|snižovat emise
        la emisión|emise; vysílání`) },

      { name: 'Společnost a politika', words: T(`
        el estado|stát; stav
        el congreso|kongres; parlament
        el senado|senát
        el/la diputado/a|poslanec; poslankyně
        el presidente / la presidenta|prezident; prezidentka
        el alcalde / la alcaldesa|starosta; starostka
        la constitución|ústava
        el tribunal|soud
        el juez / la jueza|soudce; soudkyně
        la cárcel|vězení
        el delito|trestný čin
        la violencia|násilí
        la paz|mír; klid
        el conflicto|konflikt
        el acuerdo de paz|mírová dohoda
        la frontera|hranice
        el pasaporte|pas
        la visa|vízum
        el asilo|azyl
        el/la refugiado/a|uprchlík; uprchlice
        la migración|migrace
        la comunidad|komunita; společenství
        el vecindario|sousedství; čtvrť
        el voluntariado|dobrovolnictví`) },

      { name: 'Zdraví a životní styl', words: T(`
        el bienestar|pohoda; blaho
        el hábito saludable|zdravý návyk
        la alimentación|stravování; výživa
        el nutriente|živina
        la proteína|bílkovina
        la vitamina|vitamín
        el ejercicio físico|tělesné cvičení
        la caminata|procházka; chůze
        el descanso|odpočinek
        descansar|odpočívat
        el sueño reparador|osvěžující spánek
        madrugar|vstávat brzy
        trasnochar|ponocovat
        el cansancio|únava
        agotado/a|vyčerpaný
        el dolor de cabeza|bolest hlavy
        el dolor de espalda|bolest zad
        la fiebre|horečka
        el resfriado|nachlazení
        la tos|kašel
        la herida|rána; zranění
        curarse|vyléčit se; zahojit se`) },

      { name: 'Charakter a chování', words: T(`
        generoso/a|štědrý
        tacaño/a|lakomý
        valiente|odvážný
        cobarde|zbabělý
        terco/a|tvrdohlavý
        flexible|přizpůsobivý; pružný
        curioso/a|zvědavý
        distraído/a|roztržitý
        ordenado/a|pořádný
        desordenado/a|nepořádný
        paciente|trpělivý
        impaciente|netrpělivý
        tranquilo/a|klidný
        inquieto/a|neklidný
        sociable|společenský
        tímido/a|plachý
        extrovertido/a|extrovertní
        introvertido/a|introvertní
        honesto/a|čestný
        deshonesto/a|nečestný
        leal|loajální; věrný
        desleal|nelojální
        detallista|pečlivý na detaily; pozorný
        descuidado/a|nedbalý
        tener sentido del humor|mít smysl pro humor`) },

      { name: 'Slovesa s předložkou', words: T(`
        consistir en|spočívat v
        convertirse en|stát se (čím)
        transformarse en|proměnit se v
        llegar a ser|stát se (postupně)
        empezar a|začít (něco dělat)
        volver a|znovu (něco udělat)
        seguir + gerundio|dál (něco dělat)
        acabar de|právě (něco udělat)
        estar a punto de|být na pokraji; chystat se
        tratarse de|jít o (jednat se o)
        referirse a|odkazovat na; týkat se
        pertenecer a|patřit k
        asistir a|zúčastnit se; chodit na
        participar en|účastnit se
        colaborar con|spolupracovat s
        enfrentarse a|čelit
        adaptarse a|přizpůsobit se
        renunciar a|vzdát se (čeho)
        optar por|rozhodnout se pro
        votar por|hlasovat pro
        luchar por|bojovat za
        esforzarse por|snažit se
        prepararse para|připravovat se na
        servir para|sloužit k
        quejarse de|stěžovat si na`) },
    ],
  });
})();
