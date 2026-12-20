/* Španělština B1+ – slovíčka (2/2): spojky, idiomy, pocity, bydlení, cesty, kultura, rodina */
(function () {
  const { T } = JZ;

  JZ.add('es', 'b1p', {
    vocab: [
      { name: 'Spojky do argumentace', words: T(`
        sin embargo|avšak; nicméně
        por otra parte|na druhé straně; dále
        además|kromě toho; navíc
        también|také
        tampoco|také ne
        para empezar|pro začátek
        para terminar|na závěr
        en conclusión|závěrem
        en definitiva|koneckonců; v podstatě
        al fin y al cabo|koneckonců
        por ejemplo|například
        en particular|zejména; konkrétně
        sobre todo|především
        principalmente|hlavně
        en general|obecně
        por lo general|zpravidla
        de la misma manera|stejným způsobem
        de igual modo|stejně tak
        a diferencia de|na rozdíl od
        en comparación con|ve srovnání s
        debido a|kvůli
        a causa de|kvůli; z důvodu
        gracias a|díky
        con el fin de|za účelem
        para que|aby`) },

      { name: 'Ustálené výrazy', words: T(`
        estar en apuros|být v úzkých
        salir del apuro|dostat se z úzkých
        dar en el clavo|trefit hřebík na hlavičku
        no dar pie con bola|nic se nedařit; plést se
        quedarse de piedra|zůstat jako opařený
        poner el grito en el cielo|dělat povyk; rozčilovat se
        hablar claro|mluvit na rovinu
        andarse con rodeos|chodit kolem horké kaše
        sin rodeos|bez okolků
        de buenas a primeras|z ničeho nic; najednou
        a primera vista|na první pohled
        de reojo|koutkem oka
        echar un vistazo|podívat se; mrknout
        tener la sartén por el mango|mít situaci pod kontrolou
        estar al tanto|být informovaný; vědět o tom
        ponerse al día|dohnat zpoždění; aktualizovat se
        perder el hilo|ztratit nit
        seguir el hilo|sledovat nit (hovoru)
        hacer borrón y cuenta nueva|začít s čistým štítem
        pasar página|otočit stránku; jít dál
        dejar las cosas claras|ujasnit si věci
        tomar cartas en el asunto|vzít věc do vlastních rukou
        salirse con la suya|prosadit si svou
        no hay de otra (MX)|jinak to nejde; není jiná možnost
        más vale tarde que nunca|lepší pozdě než nikdy`) },

      { name: 'Pocity a nálady', words: T(`
        estar contento/a|být spokojený; mít radost
        estar encantado/a|být nadšený
        estar emocionado/a|být dojatý; být vzrušený
        estar preocupado/a|mít starosti
        estar tenso/a|být napjatý
        estar relajado/a|být uvolněný
        sentirse a gusto|cítit se dobře; cítit se pohodlně
        sentirse incómodo/a|cítit se nepříjemně
        sentirse orgulloso/a de|cítit se hrdý na
        sentirse culpable|cítit se vinný
        la culpa|vina
        el remordimiento|výčitky svědomí
        la gratitud|vděčnost
        estar agradecido/a|být vděčný
        la esperanza|naděje
        tener esperanza|doufat; mít naději
        el miedo|strach
        tener miedo de|bát se
        el susto|leknutí; strach
        la sorpresa|překvapení
        la decepción|zklamání
        la frustración|frustrace
        el enojo (LatAm)|hněv; naštvání
        enojarse (LatAm)|naštvat se
        calmarse|uklidnit se`) },

      { name: 'Bydlení a sousedé', words: T(`
        el departamento (LatAm) / el piso|byt
        la casa|dům
        el edificio|budova
        la planta baja|přízemí
        el primer piso|první patro
        el ascensor / el elevador (MX)|výtah
        la escalera|schodiště; žebřík
        el pasillo|chodba
        la entrada|vchod; vstup
        el balcón|balkon
        la terraza|terasa
        el patio|dvůr; nádvoří
        el jardín|zahrada
        la cocina|kuchyně
        el baño|koupelna; záchod
        la recámara (MX) / el dormitorio|ložnice
        la sala (LatAm) / el salón|obývací pokoj
        el comedor|jídelna
        el clóset (MX) / el armario|skříň
        la renta (MX) / el alquiler|nájemné
        pagar la renta (MX)|platit nájem
        el contrato de alquiler|nájemní smlouva
        la llave|klíč
        la cerradura|zámek
        el timbre|zvonek`) },

      { name: 'Když se na cestě něco pokazí', words: T(`
        el retraso|zpoždění
        retrasarse|mít zpoždění; opozdit se
        la cancelación|zrušení
        cambiar de vuelo|změnit let
        la escala|mezipřistání; přestup
        el vuelo directo|přímý let
        la puerta de embarque|odletová brána
        el control de seguridad|bezpečnostní kontrola
        la aduana|celnice
        el equipaje de mano|příruční zavazadlo
        la maleta|kufr
        la mochila|batoh
        extraviarse|ztratit se; zabloudit
        la oficina de objetos perdidos|ztráty a nálezy
        quedarse sin dinero|zůstat bez peněz
        perder la cartera|ztratit peněženku
        el bolso|kabelka; taška
        la tarjeta bloqueada|zablokovaná karta
        bloquear la tarjeta|zablokovat kartu
        llamar a emergencias|volat tísňovou linku
        la ambulancia|sanitka
        el hospital|nemocnice
        la farmacia|lékárna
        pedir ayuda|požádat o pomoc
        la asistencia en carretera|silniční asistence`) },

      { name: 'Kultura, hudba a film', words: T(`
        la banda|kapela; banda
        el concierto|koncert
        el escenario|jeviště; scéna
        el público|publikum; veřejnost
        aplaudir|tleskat
        el aplauso|potlesk
        la canción|píseň
        el álbum|album
        el sencillo|singl
        la gira|turné
        el festival|festival
        la exposición|výstava
        el museo|muzeum
        la pintura|malba; obraz
        el cuadro|obraz
        la escultura|socha
        el/la artista|umělec; umělkyně
        la novela|román
        el/la autor/a|autor; autorka
        el capítulo|kapitola
        la función|představení; funkce
        el boleto (MX)|vstupenka`) },

      { name: 'Gastronomie', words: T(`
        el menú|jídelní lístek; menu
        la carta|jídelní lístek; dopis
        pedir la cuenta|požádat o účet
        la cuenta|účet
        el/la mesero/a (LatAm)|číšník; číšnice
        el/la cocinero/a|kuchař; kuchařka
        la cocina mexicana|mexická kuchyně
        el taco|taco
        la quesadilla|quesadilla
        el guacamole|guacamole
        la tortilla|tortilla; omeleta
        el chile|chili paprička
        picante|pálivý
        dulce|sladký
        salado/a|slaný
        jugoso/a|šťavnatý
        tierno/a|křehký; něžný
        duro/a|tvrdý
        crudo/a|syrový
        cocido/a|vařený; uvařený`) },

      { name: 'Technologie a digitální život', words: T(`
        el celular (LatAm) / el móvil|mobilní telefon
        la computadora (LatAm) / el ordenador|počítač
        la laptop (LatAm)|notebook
        la tableta|tablet
        la pantalla|obrazovka
        el teclado|klávesnice
        el ratón / el mouse (LatAm)|myš (k počítači)
        la contraseña|heslo
        el nombre de usuario|uživatelské jméno
        la red wifi|wifi síť
        conectarse a internet|připojit se k internetu
        la señal|signál
        cargar el celular|nabíjet mobil
        el cargador|nabíječka
        la batería|baterie
        apagar|vypnout
        encender|zapnout
        reiniciar|restartovat
        descargar|stáhnout
        subir un archivo|nahrát soubor`) },

      { name: 'Sport a pohyb', words: T(`
        el partido|zápas; strana
        el equipo|tým; vybavení
        el/la jugador/a|hráč; hráčka
        el/la portero/a|brankář; brankářka
        el gol|gól
        el empate|remíza
        empatar|remizovat
        ganar|vyhrát; vydělávat
        perder|prohrát; ztratit
        el/la campeón/a|šampion; šampionka
        la medalla|medaile
        el récord|rekord
        la cancha (LatAm)|hřiště; kurt
        la alberca (MX) / la piscina|bazén
        nadar|plavat
        correr|běhat
        andar en bicicleta (LatAm)|jezdit na kole
        la bicicleta|jízdní kolo
        el gimnasio|posilovna; tělocvična
        levantar pesas|zvedat činky
        la rutina de ejercicio|cvičební rutina
        el calentamiento|zahřátí; rozcvička`) },

      { name: 'Rodina a životní etapy', words: T(`
        el/la abuelo/a|dědeček; babička
        los abuelos|prarodiče
        el/la tío/a|strýc; teta
        el/la primo/a|bratranec; sestřenice
        el/la hermano/a mayor|starší bratr; starší sestra
        el/la hermano/a menor|mladší bratr; mladší sestra
        el/la hijo/a único/a|jedináček
        los gemelos / las gemelas|dvojčata
        el/la bebé|miminko
        el/la niño/a|dítě
        el/la adolescente|dospívající
        el/la adulto/a|dospělý; dospělá
        la unión libre (MX)|nesezdané soužití
        el padrino / la madrina|kmotr; kmotra
        el/la ahijado/a|kmotřenec; kmotřenka
        el apellido|příjmení
        el nombre de pila|křestní jméno
        heredar|zdědit
        la herencia|dědictví
        el testamento|závěť`) },

      { name: 'Úřady a služby', words: T(`
        la dependencia (MX)|úřad; státní instituce
        la cita previa|předchozí objednání
        llegar temprano|přijít včas; přijít brzy
        esperar en la fila (LatAm)|čekat ve frontě
        el número de turno|pořadové číslo
        rellenar un formulario|vyplnit formulář
        el formulario|formulář
        firmar|podepsat
        la firma|podpis
        el sello|razítko; pečeť
        la copia|kopie
        el original|originál
        la identificación oficial (MX)|úřední průkaz totožnosti
        la credencial (MX)|průkaz
        el acta de nacimiento (MX)|rodný list
        el comprobante de domicilio (MX)|doklad o bydlišti
        la constancia (LatAm)|potvrzení
        el permiso|povolení
        la licencia de conducir (LatAm)|řidičský průkaz
        renovar un documento|obnovit doklad
        la multa|pokuta
        pagar una multa|zaplatit pokutu
        el impuesto predial (MX)|daň z nemovitosti
        la declaración de impuestos|daňové přiznání`) },

      { name: 'Hovorová španělština', words: T(`
        ¡Órale! (MX)|No teda! / Jasně!
        ¡Ándale! (MX)|Tak pojď! / Přesně tak!
        ¡Sale! (MX)|Dobře! / Domluveno!
        ¡Va! (MX)|Jasně! / Platí!
        ¡A fuerzas! (MX)|Nutně; chtě nechtě
        ¿Qué onda? (MX)|Co je? / Jak je?
        ¿Qué hay?|Co je nového?
        ¡No inventes! (MX)|Nevymýšlej si! / To snad ne!
        ¡Aguas! (MX)|Pozor!
        en serio|vážně; fakt
        estar cañón (MX)|být drsné; být těžké
        estar gacho (MX)|být špatné; být ošklivé
        ¡Qué feo!|To je ošklivé! / To je škoda!
        el desmadre (MX)|chaos; bordel
        armar desmadre (MX)|dělat bordel; rozjet mejdan
        la peda (MX)|opilost; mejdan s pitím
        la cruda (MX)|kocovina
        el/la compa (MX)|kámoš; kámoška
        el/la carnal (MX)|blízký kámoš; blízká kámoška
        la raza (MX)|lidi; parta
        el jale (MX)|práce (hovorově)
        el varo (MX)|prachy
        la feria (MX)|drobné; peníze na vrácení
        el camión (MX)|autobus`) },
    ],
  });
})();
