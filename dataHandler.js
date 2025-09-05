// dataHandler.js

export class DataHandler {
  constructor() {
    this.data = [];
  }

  // Simulate fetching data (could be from API or DB)
  fetchData() {
    console.log("Fetching data...");
    this.data = ["Item 1", "Item 2", "Item 3"];
    return this.data;
  }

  // Save (add) new data
  saveData(item) {
    this.data.push(item);
    console.log(`Saved: ${item}`);
    return this.data;
  }
}
