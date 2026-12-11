// Amer Karim Electrochemical Cells - standard potentials, the cell emf and the notation (no DOM)
(function (root) {
  'use strict';

  // Standard reduction potentials in volts, the values the course sheet gives
  var ELECTRODES = [
    { id: 'Mg', half: 'Mg2+ + 2e- ⇌ Mg', e0: -2.37, metalAr: 'ماغنسيوم' },
    { id: 'Al', half: 'Al3+ + 3e- ⇌ Al', e0: -1.66, metalAr: 'ألومنيوم' },
    { id: 'Zn', half: 'Zn2+ + 2e- ⇌ Zn', e0: -0.76, metalAr: 'زنك' },
    { id: 'Fe', half: 'Fe2+ + 2e- ⇌ Fe', e0: -0.44, metalAr: 'حديد' },
    { id: 'Ni', half: 'Ni2+ + 2e- ⇌ Ni', e0: -0.25, metalAr: 'نيكل' },
    { id: 'Sn', half: 'Sn2+ + 2e- ⇌ Sn', e0: -0.14, metalAr: 'قصدير' },
    { id: 'Pb', half: 'Pb2+ + 2e- ⇌ Pb', e0: -0.13, metalAr: 'رصاص' },
    { id: 'H', half: '2H+ + 2e- ⇌ H2', e0: 0, metalAr: 'هيدروجين (المرجع)' },
    { id: 'Cu', half: 'Cu2+ + 2e- ⇌ Cu', e0: 0.34, metalAr: 'نحاس' },
    { id: 'Ag', half: 'Ag+ + e- ⇌ Ag', e0: 0.8, metalAr: 'فضة' },
    { id: 'Cl', half: 'Cl2 + 2e- ⇌ 2Cl-', e0: 1.36, metalAr: 'كلور' }
  ];

  function electrode(id) {
    var key = String(id == null ? '' : id).trim();
    var found = ELECTRODES.filter(function (e) { return e.id === key || e.id.toLowerCase() === key.toLowerCase(); });
    if (!found.length) throw new Error('القطب ' + id + ' مش في جدول الجهود');
    return Object.assign({}, found[0]);
  }

  function list() { return ELECTRODES.map(function (e) { return Object.assign({}, e); }); }

  // The more negative potential is the one oxidised, so it is the anode
  function anodeOf(a, b) {
    var x = electrode(a), y = electrode(b);
    if (x.id === y.id) throw new Error('لازم قطبين مختلفين');
    return x.e0 <= y.e0 ? x : y;
  }
  function cathodeOf(a, b) {
    var x = electrode(a), y = electrode(b);
    if (x.id === y.id) throw new Error('لازم قطبين مختلفين');
    return x.e0 > y.e0 ? x : y;
  }

  // emf = E(cathode) - E(anode)
  function cellEmf(a, b) {
    var anode = anodeOf(a, b), cathode = cathodeOf(a, b);
    var emf = cathode.e0 - anode.e0;
    return {
      anode: anode.id,
      cathode: cathode.id,
      emf: emf,
      spontaneous: emf > 0,
      // the cell is spontaneous in the direction written with this anode
      equationAr: 'الأكسدة عند ' + anode.metalAr + ' والاختزال عند ' + cathode.metalAr
    };
  }

  // The shorthand notation the course writes: anode | anode ion || cathode ion | cathode
  function notation(a, b) {
    var anode = anodeOf(a, b), cathode = cathodeOf(a, b);
    return anode.id + ' | ' + anode.id + '2+ || ' + cathode.id + '2+ | ' + cathode.id;
  }

  // Which metal is oxidised when the two are put together, in plain words
  function corrosion(a, b) {
    var anode = anodeOf(a, b);
    return { corrodes: anode.id, metalAr: anode.metalAr, why: 'لأن جهده الأقل، فهو اللي بيتأكسد' };
  }

  var api = {
    ELECTRODES: ELECTRODES,
    electrode: electrode,
    list: list,
    anodeOf: anodeOf,
    cathodeOf: cathodeOf,
    cellEmf: cellEmf,
    notation: notation,
    corrosion: corrosion
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Cells = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);