/* Španělština B1 – slovíčka: mexická a evropská varianta vedle sebe.
   (MX) je to, co Erik uslyší v Mexiku, (ES) to, co uslyší ve Španělsku.
   Pozor: `el móvil` a `el ordenador` už v datech jsou (b1-slova2.js),
   proto tu nejsou znovu – jen to, co chybělo.
   Nikdy ne `coger el autobús` – v Mexiku je `coger` vulgární, správně `tomar el autobús / el camión`. */
(function () {
  const { T } = JZ;

  JZ.add('es', 'b1', {
    vocab: [
      { name: 'Mexiko a Evropa: stejná věc, jiné slovo', words: T(`
        el jugo (LatAm) / el zumo|džus
        la papa / la patata (ES)|brambora
        el carro (LatAm) / el auto / el coche (ES)|auto
        tomar el autobús / el camión (MX)|jet autobusem`) },
    ],
  });
})();
