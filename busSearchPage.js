// busSearchPage.js
import { expect } from '@playwright/test';
import { BusSearchLocators } from '../pages/busSearchLocators.js';
import { parse } from 'date-fns';

// Page Object Model class for performing a bus search
export class BusSearchPage {
  constructor(page) {
    this.page = page;
    this.locators = new BusSearchLocators(page);
  }

  // Navigates to the ixigo bus booking homepage
  // async navigate() {
  //   await this.page.goto("https://bus.ixigo.com/");
  // }

  // Enters the source city into the "From" input field 
  async enterSourceCity(sourceCity) {
    await this.locators.fromStationInput.click();
    await this.locators.fromStationInput.fill(sourceCity);
    await this.page.getByText(sourceCity, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/searchPage/sourceCity.png', fullPage: false });
  }

  // Enters the destination city into the "To" input field 
  async enterDestinationCity(destinationCity, testInfo) {
    await this.locators.toStationInput.click();
    await this.locators.toStationInput.fill(destinationCity);
    await this.page.getByText(destinationCity, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/searchPage/destinationCity.png', fullPage: false });
    const destinationSearchscreenshot = await this.page.screenshot()
    testInfo?.attach?.("Destination search Screenshot",{body : destinationSearchscreenshot, contentType : "image/png"})
  }

  // Selects the travel date 
  async selectTravelDate(travelDate) {
    await this.locators.travelDateInput.click();
    const dateStr = travelDate.toString();
    const date = parse(dateStr, 'dd/MM/yyyy', new Date());
    const day = String(date.getDate());
    await this.page.getByText(day, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/searchPage/travelDate.png', fullPage: false });
  }

  // Clicks the search button 
  async clickSearch(testInfo) {
    await this.locators.searchButton.click();
    await this.page.screenshot({ path: 'screenshots/searchPage/searchClicked.png', fullPage: false });
    const clickSearchscreenshot = await this.page.screenshot()
    testInfo?.attach?.("Click search Screenshot",{body : clickSearchscreenshot, contentType : "image/png"})
  }

  // Verifies that bus results are displayed on the page
  async busResultsDisplayed(sourceCity) {
    const sourceElements = await this.page.locator('source-name.text-grey.text-sm').all();
    for (const element of sourceElements) {
      const text = await element.textContent();
      expect(text.trim()).toMatch(new RegExp(`^${sourceCity}`));
    }
    await this.page.screenshot({ path: 'screenshots/searchPage/busResults.png', fullPage: true });
    console.log("Available Buses are displayed and source city is verified");
  }
}