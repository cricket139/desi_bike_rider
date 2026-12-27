// =========================================================================
// DESI BIKE RIDER - UPDATE 1 (Modular Updates File)
// Aage ke saare naye features, bikes, rules, aur map updates yahin add honge!
// =========================================================================

if (window.DesiGame) {
  window.DesiGame.registerUpdate(function (game) {
    // 1. Takkar Fine & Safe Progress Rules
    // 1st Takkar: ₹100, 2nd Takkar: ₹250, 3rd Takkar: ₹500
    game.config.crashFines = [100, 250, 500];
    // Agar koi gadi wala jaan-boojh kar / piche se takkar mare to us par ₹1000 fine!
    game.config.trafficFaultFine = 1000;
    // Unlocked bikes dubara lock nahi hongi & purana bacha hua paisa ₹0 nahi hoga!
    game.config.keepBikesOnGameOver = true;
    game.config.keepMoneyOnGameOver = true;

    // 2. Bada City Map (4800 x 4800 — 2.25x Bigger Open World!)
    game.config.worldSize = 4800;
    game.config.blockSize = 400;
    game.config.roadWidth = 148;
    game.config.laneOffset = 35;
    game.config.trafficCount = 46;

    // Naye Landmarks bade map ke liye
    game.LANDMARKS.push(
      { name: 'Highway Toll Plaza', x: 3600, y: 800, icon: '🛣️' },
      { name: 'Old Bazaar Chowk', x: 3600, y: 2000, icon: '🏪' },
      { name: 'Cricket Stadium', x: 4400, y: 2800, icon: '🏏' },
      { name: 'Airport Road', x: 3600, y: 4000, icon: '✈️' },
      { name: 'Industrial Area', x: 2000, y: 4000, icon: '🏭' },
      { name: 'New Bus Terminal', x: 800, y: 3600, icon: '🚍' }
    );

    // 3. Map Traffic mein Trucks aur AI Bikes add karein (Car, Auto, SUV, Bus ke saath)
    game.VEHICLE_TYPES.push(
      {
        kind: 'truck',
        len: 132,
        wid: 46,
        colors: ['#ea580c', '#eab308', '#0284c7', '#16a34a'],
        speed: 105,
        mapColor: '#a855f7'
      },
      {
        kind: 'bike',
        len: 48,
        wid: 20,
        colors: ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b'],
        speed: 165,
        mapColor: '#fde047'
      }
    );

    // 4. Bikes ki Price Thoda Badhai Gayi Hai (Better Progression)
    const updatedPrices = {
      cycle: 0,
      splendor: 600,
      pulsar: 1800,
      bullet: 4000,
      r15: 8000,
      ktm: 15000,
      hayabusa: 28000,
      h2r: 50000
    };

    game.BIKES.forEach(function (bike) {
      if (updatedPrices[bike.id] !== undefined) {
        bike.price = updatedPrices[bike.id];
      }
    });

    // 5. Enable Side View & 360° Rotatable Full Map
    game.config.enableSideView = true;
    game.config.enableFullMapRotate = true;
  });
}
