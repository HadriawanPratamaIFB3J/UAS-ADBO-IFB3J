/* ==============================
   ENUM / TIPE DATA
   ============================== */

const Builder = {
  FENDER: "Fender",
  MARTIN: "Martin",
  GIBSON: "Gibson",
  COLLINGS: "Collings",
  OLSON: "Olson",
  RYAN: "Ryan",
  PRS: "PRS"
};

const Type = {
  ACOUSTIC: "Acoustic",
  ELECTRIC: "Electric"
};

const Wood = {
  MAHOGANY: "Mahogany",
  MAPLE: "Maple",
  ALDER: "Alder",
  ROSEWOOD: "Rosewood",
  SITKA: "Sitka"
};

/* ==============================
   CLASS GuitarSpec
   ============================== */

class GuitarSpec {
  constructor(builder, model, type, backWood, topWood) {
    this.builder = builder;
    this.model = model;
    this.type = type;
    this.backWood = backWood;
    this.topWood = topWood;
  }

  matches(otherSpec) {
    if (this.builder !== otherSpec.builder) return false;
    if (
      this.model &&
      this.model.toLowerCase() !== otherSpec.model.toLowerCase()
    ) return false;
    if (this.type !== otherSpec.type) return false;
    if (this.backWood !== otherSpec.backWood) return false;
    if (this.topWood !== otherSpec.topWood) return false;

    return true;
  }
}

/* ==============================
   CLASS Guitar
   ============================== */

class Guitar {
  constructor(serialNumber, price, spec) {
    this.serialNumber = serialNumber;
    this.price = price;
    this.spec = spec;
  }

  getSerialNumber() {
    return this.serialNumber;
  }

  getPrice() {
    return this.price;
  }

  getSpec() {
    return this.spec;
  }
}

/* ==============================
   CLASS Inventory
   ============================== */

class Inventory {
  constructor() {
    this.guitars = [];
  }

  addGuitar(serialNumber, price, spec) {
    const guitar = new Guitar(serialNumber, price, spec);
    this.guitars.push(guitar);
  }

  search(searchSpec) {
    const matchingGuitars = [];

    for (const guitar of this.guitars) {
      if (guitar.getSpec().matches(searchSpec)) {
        matchingGuitars.push(guitar);
      }
    }

    return matchingGuitars;
  }
}

/* ==============================
   CONTOH PENGGUNAAN
   ============================== */

const inventory = new Inventory();

// Tambah gitar ke inventory
inventory.addGuitar(
  "SN001",
  15000000,
  new GuitarSpec(
    Builder.FENDER,
    "Stratocaster",
    Type.ELECTRIC,
    Wood.ALDER,
    Wood.MAPLE
  )
);

inventory.addGuitar(
  "SN002",
  18000000,
  new GuitarSpec(
    Builder.GIBSON,
    "Les Paul",
    Type.ELECTRIC,
    Wood.MAHOGANY,
    Wood.MAPLE
  )
);

// Spec yang dicari
const searchSpec = new GuitarSpec(
  Builder.FENDER,
  "Stratocaster",
  Type.ELECTRIC,
  Wood.ALDER,
  Wood.MAPLE
);

// Cari gitar
const results = inventory.search(searchSpec);

// Output hasil pencarian
if (results.length > 0) {
  console.log("Guitar ditemukan:");
  results.forEach(guitar => {
    console.log("---------------------");
    console.log("Serial :", guitar.getSerialNumber());
    console.log("Price  :", guitar.getPrice());
  });
} else {
  console.log("Guitar tidak ditemukan");
}
