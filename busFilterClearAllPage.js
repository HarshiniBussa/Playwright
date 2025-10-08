// busFilterClearAllPage.js
import { expect } from '@playwright/test';
import { BusSearchLocators } from '../pages/busSearchLocators.js';
import { parse } from 'date-fns';

export class BusFilterClearAllPage {
  constructor(page) {
    this.page = page;
    this.locators = new BusSearchLocators(page);
    this.acFilter = this.page.locator('a').filter({ hasText: /AC$/i }).first();
    this.clearAllButton = this.page.getByText('Clear All');
  }
 
  // Navigates to the ixigo bus booking homepage
  async navigate() {
    await this.page.goto('https://bus.ixigo.com/');
    await this.page.screenshot({ path: 'screenshots/filterClearAll/navigate.png' });
  }
 
  // Enters the source city into the "From" input field 
  async enterSourceCity(sourceCity) {
    await this.locators.fromStationInput.click();
    await this.locators.fromStationInput.fill(sourceCity);
    await this.page.getByText(sourceCity, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/filterClearAll/sourceCity.png' });
  }

  // Enters the destination city into the "To" input field 
  async enterDestinationCity(destinationCity) {
    await this.locators.toStationInput.click();
    await this.locators.toStationInput.fill(destinationCity);
    await this.page.getByText(destinationCity, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/filterClearAll/destinationCity.png' });
  }
  
  // Selects the travel date 
  async selectTravelDate(travelDate) {
    await this.locators.travelDateInput.click();
    const date = parse(travelDate, 'dd/MM/yyyy', new Date());
    const day = String(date.getDate());
    await this.page.getByText(day, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/filterClearAll/travelDate.png' });
  }
 
  // Clicks the search button 
  async clickSearch() {
    await this.locators.searchButton.click();
    await this.page.screenshot({ path: 'screenshots/filterClearAll/searchClicked.png' });
  }
 
  async applyFilter() {
    await this.acFilter.click();
    await this.page.screenshot({ path: 'screenshots/filterClearAll/filterApplied.png' });
  }
 
  async clearAll() {
    await this.clearAllButton.click();
    await this.page.screenshot({ path: 'screenshots/filterClearAll/clearAllClicked.png' });
  }
 
  // Verifies that Clear All button is hidden
  async assertFiltersCleared() {
    await expect(this.clearAllButton).toBeHidden();
    await this.page.screenshot({ path: 'screenshots/filterClearAll/assertFiltersCleared.png', fullPage: true });
    console.log("Clear All button is hidden");
  }
}