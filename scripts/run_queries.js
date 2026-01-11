print("\n(a) Aufträge 2021 über Entwicklung Onlineshop oder Installation Webserver:");
printjson(
  db.auftrag.find({
    jahr: 2021,
    beschreibung: { $in: ["Entwicklung Onlineshop", "Installation Webserver"] }
  }).toArray()
);

print("\n(b) Auftragsbeschreibungen 2021 (nur beschreibung):");
printjson(
  db.auftrag.find({ jahr: 2021 }, { _id: 0, beschreibung: 1 }).toArray()
);

print("\n(c) Kundennamen mit Auftrag >= 5000:");
printjson(
  db.kunde.find(
    { auftraege: { $elemMatch: { kosten: { $gte: 5000 } } } },
    { _id: 0, name: 1 }
  ).toArray()
);

print("\n(d) Kunde mit Auftragsnummer 1222:");
const a1222 = db.auftrag.findOne({ auftragsnummer: 1222 }, { _id: 1 });
printjson(
  db.kunde.find(
    { "auftraege.details.$id": a1222._id },
    { _id: 0, name: 1 }
  ).toArray()
);

print("\n(e) Gesamtkosten je Kunde:");
printjson(
  db.kunde.aggregate([
    { $unwind: "$auftraege" },
    { $group: { _id: "$name", summeKosten: { $sum: "$auftraege.kosten" } } },
    { $project: { _id: 0, name: "$_id", summeKosten: 1 } },
    { $sort: { summeKosten: -1 } }
  ]).toArray()
);

print("\n(f) Jahr mit höchster Einnahme aus 'Onlineshop' Aufträgen:");
printjson(
  db.auftrag.aggregate([
    { $match: { beschreibung: /Onlineshop/i } },
    { $group: { _id: "$jahr", summe: { $sum: "$kosten" } } },
    { $sort: { summe: -1 } },
    { $limit: 1 },
    { $project: { _id: 0, jahr: "$_id", summe: 1 } }
  ]).toArray()
);

print("\n(g) Einnahmen 2021 je Auftragsbeschreibung:");
printjson(
  db.auftrag.aggregate([
    { $match: { jahr: 2021 } },
    { $group: { _id: "$beschreibung", summe: { $sum: "$kosten" } } },
    { $project: { _id: 0, beschreibung: "$_id", summe: 1 } },
    { $sort: { summe: -1 } }
  ]).toArray()
);

print("\nDone");
