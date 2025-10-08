// busSearchBlankPage.js
import { expect } from "@playwright/test";
import { BusSearchLocators } from '../pages/busSearchLocators.js';
import { parse } from 'date-fns';

export class BusSearchBlankPage {
  constructor(page) {
    this.page = page;
    this.locators = new BusSearchLocators(page);
  }

  // Navigates to the ixigo bus booking homepage
  async navigate() {
    await this.page.goto("https://bus.ixigo.com/");
    await this.page.screenshot({ path: 'screenshots/blankSearchScreenshots/navigate.png', fullPage: false });
  }

  //Enters an empty string into the source city input field
  async enterSourceCity() {
    await this.locators.fromStationInput.click();
    await this.locators.fromStationInput.fill("");
    await this.page.screenshot({ path: 'screenshots/blankSearchScreenshots/sourceCity.png', fullPage: false });
  }

  //Enters an empty string into the destination city input field
  async enterDestinationCity() {
    await this.locators.toStationInput.click();
    await this.locators.toStationInput.fill("");
    await this.page.screenshot({ path: 'screenshots/blankSearchScreenshots/destinationCity.png', fullPage: false });
  }

  // Selects a travel date
  async selectTravelDate(travelDate) {
    await this.locators.travelDateInput.click();
    const dateStr = travelDate.toString();
    const date = parse(dateStr, 'dd/MM/yyyy', new Date());
    // console.log(date)
    const day = String(date.getDate());
    await this.page.getByText(day, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/blankSearchScreenshots/travelDate.png', fullPage: false });
  }

  // Clicks the search button 
  async clickSearch() {
    await this.locators.searchButton.click();
    await this.page.screenshot({ path: 'screenshots/blankSearchScreenshots/searchClicked.png', fullPage: false });
  }

  // Verifies that the appropriate error message is displayed 
  async errorDisplayed() {
    await expect(this.locators.errorMessage).toContainText("Please enter your Origin City");
    await this.page.screenshot({ path: 'screenshots/blankSearchScreenshots/errorDisplayed.png', fullPage: true });
    console.log("Error('Please enter your Origin City') is displayed");
  }
}