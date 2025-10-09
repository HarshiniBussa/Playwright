// busSortByPricePage.js
import { expect } from '@playwright/test';
import { BusSearchLocators } from '../pages/busSearchLocators.js';
import { parse } from 'date-fns';

// Page Object Model class for sorting buses by price
export class BusSortByPricePage {
  constructor(page) {
    this.page = page;
    this.locators = new BusSearchLocators(page);
    this.sortByPrice = this.page.getByText('Price').first()
  }

  // Enters the source city into the "From" input field 
  async enterSourceCity(sourceCity) {
    await this.locators.fromStationInput.click();
    await this.locators.fromStationInput.fill(sourceCity);
    await this.page.getByText(sourceCity, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/sortByPrice/sourceCity.png', fullPage: false });
  }

  // Enters the destination city into the "To" input field 
  async enterDestinationCity(destinationCity, testInfo) {
    await this.locators.toStationInput.click();
    await this.locators.toStationInput.fill(destinationCity);
    await this.page.getByText(destinationCity, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/sortByPrice/destinationCity.png', fullPage: false });
    const destinationSearchscreenshot = await this.page.screenshot()
    testInfo?.attach?.("Destination search Screenshot",{body : destinationSearchscreenshot, contentType : "image/png"})
  }
  
  // Selects the travel date 
  async selectTravelDate(travelDate) {
    await this.locators.travelDateInput.click();
    const date = parse(travelDate, 'dd/MM/yyyy', new Date());
    const day = String(date.getDate());
    await this.page.getByText(day, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/sortByPrice/travelDate.png', fullPage: false });
  }
  
  // Clicks the search button 
  async clickSearch() {
    await this.locators.searchButton.click();
    await this.page.screenshot({ path: 'screenshots/sortByPrice/searchClicked.png', fullPage: false });
  }

  // Applies sorting by price
  async sorting(testInfo) {
    await this.sortByPrice.click();
    await this.page.screenshot({ path: 'screenshots/sortByPrice/sortedByPrice.png', fullPage: true });
    const clickSearchscreenshot = await this.page.screenshot()
    testInfo?.attach?.("Click search Screenshot",{body : clickSearchscreenshot, contentType : "image/png"})
  }

  // Verifies that bus prices are sorted in ascending order
  async sortResultsDisplayed() {
        // Wait for fare elements to be visible
        await this.page.waitForSelector('strong.h5.fare span');
        // Get all fare elements
        const fareElements = await this.page.$$('strong.h5.fare span');
        const prices = [];
        for (const element of fareElements) {
          const priceText = await element.textContent();
          const price = parseInt(priceText.replace(/[^\d]/g,''),10);
          prices.push(price);
        }
        // Assert that prices are sorted in ascending order
        const sortedPrices = prices.slice().sort((a, b) => a - b);
        expect(prices).toEqual(sortedPrices);
        await this.page.screenshot({ path: 'screenshots/sortByPrice/sortResultsDisplayed.png', fullPage: true });
        console.log("Price are displayed in ascending order")
      }
}