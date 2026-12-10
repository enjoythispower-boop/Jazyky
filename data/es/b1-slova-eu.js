/* Španělština B1 – slovíčka: mexická a evropská varianta vedle sebe.
   (MX) je to, co Erik uslyší v Mexiku, (ES) to, co uslyší ve Španělsku.
   Nikdy ne `coger el autobús` – v Mexiku je `coger` vulgární, správně `tomar el autobús / el camión`. */
(function () {
  const { T } = JZ;

  JZ.add('es', 'b1', {
    vocab: [
      { name: 'Mexiko a Evropa: stejná věc, jiné slovo', words: T(`
        el celular (LatAm) / el móvil (ES)|mobilní telefon
        la computadora (LatAm) / el ordenador (ES)|počítač
        el jugo (LatAm) / el zumo (ES)|džus
        la papa / la patata (ES)|brambora
        tomar el autobús / el camión (MX)|jet autobusem`) },
    ],
  });
})();
