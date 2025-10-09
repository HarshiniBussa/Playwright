// busFilterByTypePage.js
import { expect } from '@playwright/test';
import { BusSearchLocators } from '../pages/busSearchLocators.js';
import { parse } from 'date-fns';

// Page Object Model class for filtering buses by type
export class BusFilterByTypePage {
  constructor(page) {
    this.page = page;
    this.locators = new BusSearchLocators(page);
    this.activeBusType = this.page.locator('#seat-filter-bus-type .btn.active')
  }

  // Enters the source city into the "From" input field 
  async enterSourceCity(sourceCity) {
    await this.locators.fromStationInput.click();
    await this.locators.fromStationInput.fill(sourceCity);
    await this.page.getByText(sourceCity, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/filterByType/sourceCity.png', fullPage: false });
  }

  // Enters the destination city into the "To" input field   
  async enterDestinationCity(destinationCity, testInfo) {
    await this.locators.toStationInput.click();
    await this.locators.toStationInput.fill(destinationCity);
    await this.page.getByText(destinationCity, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/filterByType/destinationCity.png', fullPage: false });
    const destinationSearchscreenshot = await this.page.screenshot()
    testInfo?.attach?.("Destination search Screenshot",{body : destinationSearchscreenshot, contentType : "image/png"})
  }

  // Selects the travel date 
  async selectTravelDate(travelDate) {
    await this.locators.travelDateInput.click();
    const date = parse(travelDate, 'dd/MM/yyyy', new Date());
    const day = String(date.getDate());
    await this.page.getByText(day, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/filterByType/travelDate.png', fullPage: false });
  }

  // Clicks the search button 
  async clickSearch(testInfo) {
    await this.locators.searchButton.click();
    await this.page.screenshot({ path: 'screenshots/filterByType/searchClicked.png', fullPage: false });
    const clickSearchscreenshots = await this.page.screenshot()
    testInfo?.attach?.("Click search Screenshot",{body : clickSearchscreenshots, contentType : "image/png"})
  }

  // Selects a specific bus type from the filter options
  async selectBusType(busType) {
    await this.page.getByText(busType, { exact: true }).first().click();
    await this.page.screenshot({ path: `screenshots/filterByType/busTypeSelected_${busType}.png`, fullPage: false });
  }
  
  // Asserts that the selected bus type is active
  async assertBusType(busType) {
    // Verifies that the correct bus type is active
    await expect(this.activeBusType).toContainText(busType);
    await this.page.screenshot({ path: `screenshots/filterByType/assertBusType_${busType}.png`, fullPage: false });
    console.log(`${busType} bus type filter is applied`);
  }
}