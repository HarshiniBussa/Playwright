// busFilterClearAllPage.js
import { expect } from '@playwright/test';
import { BusSearchLocators } from '../pages/busSearchLocators.js';
import { parse } from 'date-fns';

// Page Object Model class for testing the "Clear All" filter functionality
export class BusFilterClearAllPage {
  constructor(page) {
    this.page = page;
    this.locators = new BusSearchLocators(page);
    this.acFilter = this.page.locator('a').filter({ hasText: /AC$/i }).first();
    this.clearAllButton = this.page.getByText('Clear All');
  }
 
  // Enters the source city into the "From" input field 
  async enterSourceCity(sourceCity) {
    await this.locators.fromStationInput.click();
    await this.locators.fromStationInput.fill(sourceCity);
    await this.page.getByText(sourceCity, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/filterClearAll/sourceCity.png' });
  }

  // Enters the destination city into the "To" input field 
  async enterDestinationCity(destinationCity,testInfo) {
    await this.locators.toStationInput.click();
    await this.locators.toStationInput.fill(destinationCity);
    await this.page.getByText(destinationCity, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/filterClearAll/destinationCity.png' });
    const destinationSearchscreenshot = await this.page.screenshot()
    testInfo?.attach?.("Destination search Screenshot",{body : destinationSearchscreenshot, contentType : "image/png"})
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
 
  // Applies the a bus filter
  async applyFilter(testInfo) {
    await this.acFilter.click();
    await this.page.screenshot({ path: 'screenshots/filterClearAll/filterApplied.png' });
    const applyFilterscreenshots = await this.page.screenshot()
    testInfo?.attach?.("Apply Filter Screenshot",{body : applyFilterscreenshots, contentType : "image/png"})
  }
 
  // Clears all applied filters
  async clearAll(testInfo) {
    await this.clearAllButton.click();
    await this.page.screenshot({ path: 'screenshots/filterClearAll/clearAllClicked.png' });
    const clickSearchscreenshots = await this.page.screenshot()
    testInfo?.attach?.("Click search Screenshot",{body : clickSearchscreenshots, contentType : "image/png"})
  }
 
  // Verifies that the "Clear All" button is hidden after clearing filters
  async assertFiltersCleared() {
    await expect(this.clearAllButton).toBeHidden();
    await this.page.screenshot({ path: 'screenshots/filterClearAll/assertFiltersCleared.png', fullPage: false });
    console.log("Clear All button is hidden");
  }
}