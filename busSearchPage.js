// busSearchPage.js
import { expect } from '@playwright/test';
import { BusSearchLocators } from '../pages/busSearchLocators.js';
import { parse } from 'date-fns';

export class BusSearchPage {
  constructor(page) {
    this.page = page;
    this.locators = new BusSearchLocators(page);
  }

  // Navigates to the ixigo bus booking homepage
  async navigate() {
    await this.page.goto("https://bus.ixigo.com/");
  }

  // Enters the source city into the "From" input field 
  async enterSourceCity(sourceCity) {
    await this.locators.fromStationInput.click();
    await this.locators.fromStationInput.fill(sourceCity);
    await this.page.getByText(sourceCity, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/searchPagescreenshots/sourceCity.png', fullPage: false });
  }

  // Enters the destination city into the "To" input field 
  async enterDestinationCity(destinationCity) {
    await this.locators.toStationInput.click();
    await this.locators.toStationInput.fill(destinationCity);
    await this.page.getByText(destinationCity, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/searchPagescreenshots/destinationCity.png', fullPage: false });
  }

  // Selects the travel date 
  async selectTravelDate(travelDate) {
    await this.locators.travelDateInput.click();
    const dateStr = travelDate.toString();
    const date = parse(dateStr, 'dd/MM/yyyy', new Date());
    // console.log(date)
    const day = String(date.getDate());
    await this.page.getByText(day, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/searchPagescreenshots/travelDate.png', fullPage: false });
  }

  // Clicks the search button 
  async clickSearch() {
    await this.locators.searchButton.click();
    await this.page.screenshot({ path: 'screenshots/searchPagescreenshots/searchClicked.png', fullPage: false });
  }

  // Verifies that bus results are displayed on the page
  async busResultsDisplayed(sourceCity) {
    const sourceElements = await this.page.locator('.source-name.text-grey').all();
    for (const element of sourceElements) {
      const text = await element.textContent();
      expect(text.trim()).toMatch(new RegExp(`^${sourceCity}`));
    }
    await this.page.screenshot({ path: 'screenshots/searchPagescreenshots/busResults.png', fullPage: true });
    console.log("Available Buses are displayed and source city is verified");
  }
}