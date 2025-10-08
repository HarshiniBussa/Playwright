// BusSearchLocators.js
export class BusSearchLocators {
    constructor(page) {
      this.fromStationInput = page.getByPlaceholder('From Station');
      this.toStationInput = page.getByRole('textbox', { name: 'To Station' });
      this.travelDateInput = page.getByRole('textbox', { name: 'Onward Journey Date' });
      // this.searchButton = page.getByRole('button', { name: 'Search' });
      this.searchButton = page.getByText('Search').first();
      this.busResults = page.locator('.buses-availability');
      this.errorMessage = page.locator('span.error', { hasText: 'Please enter your Origin City' });
    }
  }