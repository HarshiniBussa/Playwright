// busSearchInvalidPage.js
import { expect } from '@playwright/test';
import { BusSearchLocators } from '../pages/busSearchLocators.js';
import { parse } from 'date-fns';

export class BusSearchInvalidPage {
  constructor(page) {
    this.page = page;
    this.locators = new BusSearchLocators(page);
  }

  // Navigates to the ixigo bus booking homepage
  async navigate() {
    await this.page.goto("https://bus.ixigo.com/");
    await this.page.screenshot({ path: 'screenshots/invalidsearchPagescreenshots/navigate.png', fullPage: false });
  }

  //Enters an invalid source city 
  async enterSourceCity(sourceCity) {
    await this.locators.fromStationInput.click();
    await this.locators.fromStationInput.fill(sourceCity);
    await this.page.screenshot({ path: 'screenshots/invalidsearchPagescreenshots/sourceCity.png', fullPage: false });
  }

  //Enters an invalid destination city 
  async enterDestinationCity(destinationCity) {
    await this.locators.toStationInput.click();
    await this.locators.toStationInput.fill(destinationCity);
    await this.page.screenshot({ path: 'screenshots/invalidsearchPagescreenshots/destinationCity.png', fullPage: false });
  }

  // Selects a travel date 
  async selectTravelDate(travelDate) {
    await this.locators.travelDateInput.click();
    const dateStr = travelDate.toString();
    const date = parse(dateStr, 'dd/MM/yyyy', new Date());
    // console.log(daste)
    const day = String(date.getDate());
    await this.page.getByText(day, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/invalidsearchPagescreenshots/travelDate.png', fullPage: false });
  }

  // Clicks the search button 
  async clickSearch() {
    await this.locators.searchButton.click();
    await this.page.screenshot({ path: 'screenshots/invalidsearchPagescreenshots/searchClicked.png', fullPage: false });
  }

  // Verifies that the appropriate error message is displayed 
  async errorDisplayed() {
    await expect(this.locators.errorMessage).toContainText("Please enter your Origin City");
    await this.page.screenshot({ path: 'screenshots/invalidsearchPagescreenshots/errorDisplayed.png', fullPage: false });
    console.log("Error('Please enter your Origin City') is displayed");
  }
}