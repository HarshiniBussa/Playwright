// busFilterByTypePage.js
import { expect } from '@playwright/test';
import { BusSearchLocators } from '../pages/busSearchLocators.js';
import { parse } from 'date-fns';

export class BusFilterByTypePage {
  constructor(page) {
    this.page = page;
    this.locators = new BusSearchLocators(page);
    this.activeBusType = this.page.locator('#seat-filter-bus-type .btn.active')
  }

  async navigate() {
    await this.page.goto('https://bus.ixigo.com/');
    await this.page.screenshot({ path: 'screenshots/filterByType/navigate.png', fullPage: false });
  }

  async enterSourceCity(sourceCity) {
    await this.locators.fromStationInput.click();
    await this.locators.fromStationInput.fill(sourceCity);
    await this.page.getByText(sourceCity, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/filterByType/sourceCity.png', fullPage: false });
  }

  async enterDestinationCity(destinationCity) {
    await this.locators.toStationInput.click();
    await this.locators.toStationInput.fill(destinationCity);
    await this.page.getByText(destinationCity, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/filterByType/destinationCity.png', fullPage: false });
  }

  async selectTravelDate(travelDate) {
    await this.locators.travelDateInput.click();
    const date = parse(travelDate, 'dd/MM/yyyy', new Date());
    const day = String(date.getDate());
    await this.page.getByText(day, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/filterByType/travelDate.png', fullPage: false });
  }

  async clickSearch() {
    await this.locators.searchButton.click();
    await this.page.screenshot({ path: 'screenshots/filterByType/searchClicked.png', fullPage: false });
  }

  async selectBusType(busType) {
    await this.page.getByText(busType, { exact: true }).first().click();
    await this.page.screenshot({ path: `screenshots/filterByType/busTypeSelected_${busType}.png`, fullPage: false });
  }

  async assertBusType(busType) {
    await expect(this.activeBusType).toContainText(busType);
    await this.page.screenshot({ path: `screenshots/filterByType/assertBusType_${busType}.png`, fullPage: true });
    console.log(`${busType} bus type filter is applied`);
  }
}