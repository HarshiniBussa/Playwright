// busSearchInvalidPage.js
import { expect } from '@playwright/test';
import { BusSearchLocators } from '../pages/busSearchLocators.js';
import { parse } from 'date-fns';


// Page Object Model class for testing invalid input behavior in bus search
export class BusSearchInvalidPage {
  constructor(page) {
    this.page = page;
    this.locators = new BusSearchLocators(page);
  }

  //Enters an invalid source city 
  async enterSourceCity(sourceCity) {
    await this.locators.fromStationInput.click();
    await this.locators.fromStationInput.fill(sourceCity);
    await this.page.screenshot({ path: 'screenshots/invalidsearchPage/sourceCity.png', fullPage: false });
  }

  //Enters an invalid destination city 
  async enterDestinationCity(destinationCity, testInfo) {
    await this.locators.toStationInput.click();
    await this.locators.toStationInput.fill(destinationCity);
    await this.page.screenshot({ path: 'screenshots/invalidsearchPage/destinationCity.png', fullPage: false });
    const destinationSearchscreenshot = await this.page.screenshot()
    testInfo?.attach?.("Destination search Screenshot",{body : destinationSearchscreenshot, contentType : "image/png"})
  }

  // Selects a travel date 
  async selectTravelDate(travelDate) {
    await this.locators.travelDateInput.click();
    const dateStr = travelDate.toString();
    const date = parse(dateStr, 'dd/MM/yyyy', new Date());
    const day = String(date.getDate());
    await this.page.getByText(day, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/invalidsearchPage/travelDate.png', fullPage: false });
  }

  // Clicks the search button 
  async clickSearch(testInfo) {
    await this.locators.searchButton.click();
    await this.page.screenshot({ path: 'screenshots/invalidsearchPage/searchClicked.png', fullPage: false });
    const clickSearchscreenshots = await this.page.screenshot()
    testInfo?.attach?.("Click search Screenshot",{body : clickSearchscreenshots, contentType : "image/png"})
  }

  // Verifies that the appropriate error message is displayed 
  async errorDisplayed() {
    await expect(this.locators.errorMessage).toContainText("Please enter your Origin City");
    await this.page.screenshot({ path: 'screenshots/invalidsearchPage/errorDisplayed.png', fullPage: false });
    console.log("Error('Please enter your Origin City') is displayed");
  }
}