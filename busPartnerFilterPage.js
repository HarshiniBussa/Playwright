//busPartnerFilterPage.js
import { expect } from '@playwright/test';
import { BusSearchLocators } from './busSearchLocators.js';
import { parse } from 'date-fns';

// Page Object Model class for filtering buses by partner name
export class BusPartnerFilterPage {
  constructor(page) {
    this.page = page;
    this.locators = new BusSearchLocators(page);
    this.busPartnerTab = this.page.getByText('Bus Partner');
    this.busPartnerSearchBox = this.page.getByPlaceholder('Search here');
    this.busPartnerSelector = this.page.getByPlaceholder('Search here');
    this.busHeadings = this.page.locator('h5.title');
  }

  // Enters the source city into the "From" input field 
  async enterSourceCity(sourceCity) {
    await this.locators.fromStationInput.click();
    await this.locators.fromStationInput.fill(sourceCity);
    await this.page.getByText(sourceCity, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/busPartnerFilter/sourceCity.png' });
  }

  // Enters the destination city into the "To" input field 
  async enterDestinationCity(destinationCity, testInfo) {
    await this.locators.toStationInput.click();
    await this.locators.toStationInput.fill(destinationCity);
    await this.page.getByText(destinationCity, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/busPartnerFilter/destinationCity.png' });
    const destinationSearchscreenshot = await this.page.screenshot()
    testInfo?.attach?.("Destination search Screenshot",{body : destinationSearchscreenshot, contentType : "image/png"})
  }

  // Selects the travel date 
  async selectTravelDate(travelDate) {
    await this.locators.travelDateInput.click();
    const date = parse(travelDate, 'dd/MM/yyyy', new Date());
    const day = String(date.getDate());
    await this.page.getByText(day, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/busPartnerFilter/travelDate.png' });
  }

  // Clicks the search button 
  async clickSearch(testInfo) {
    await this.locators.searchButton.click();
    await this.page.screenshot({ path: 'screenshots/busPartnerFilter/searchClicked.png' });
    const clickSearchscreenshots = await this.page.screenshot()
    testInfo?.attach?.("Click search Screenshot",{body : clickSearchscreenshots, contentType : "image/png"})
  }
  
  // Selects a specific bus partner from the filter options
  async selectBusPartner(busPartner) {
    await this.busPartnerTab.click();
    await this.busPartnerSearchBox.click();
    await this.busPartnerSearchBox.fill(busPartner);
    await this.page.locator('#list-filter-option-container').getByText(busPartner, { exact: true }).click();
    await this.page.screenshot({ path: `screenshots/busPartnerFilter/busPartnerSelected_${busPartner}.png` });
  }

  // Asserts that all listed buses belong to the selected bus partner
  async assertBusPartner(busPartner) {
    const allHeadings =await this.busHeadings.all();
    for (const heading of allHeadings) {
      const text = await heading.textContent();
      expect(text.trim()).toMatch(new RegExp(`^${busPartner}`));
    }
    await this.page.screenshot({ path: `screenshots/busPartnerFilter/assertBusPartner_${busPartner}.png`, fullPage: true });
    console.log(`All displayed buses are from '${busPartner}'`);
  }
}