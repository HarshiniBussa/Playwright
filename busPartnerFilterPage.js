//busPartnerFilterPage.js
import { expect } from '@playwright/test';
import { BusSearchLocators } from './busSearchLocators.js';
import { parse } from 'date-fns';

export class BusPartnerFilterPage {
  constructor(page) {
    this.page = page;
    this.locators = new BusSearchLocators(page);
    this.busPartnerTab = this.page.getByText('Bus Partner');
    this.busPartnerSearchBox = this.page.getByPlaceholder('Search here');
    this.busHeadings = this.page.locator('h5.title');
  }

  async navigate() {
    await this.page.goto('https://bus.ixigo.com/');
    await this.page.screenshot({ path: 'screenshots/busPartnerFilter/navigate.png' });
  }

  async enterSourceCity(sourceCity) {
    await this.locators.fromStationInput.click();
    await this.locators.fromStationInput.fill(sourceCity);
    await this.page.getByText(sourceCity, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/busPartnerFilter/sourceCity.png' });
  }

  async enterDestinationCity(destinationCity) {
    await this.locators.toStationInput.click();
    await this.locators.toStationInput.fill(destinationCity);
    await this.page.getByText(destinationCity, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/busPartnerFilter/destinationCity.png' });
  }

  async selectTravelDate(travelDate) {
    await this.locators.travelDateInput.click();
    const date = parse(travelDate, 'dd/MM/yyyy', new Date());
    const day = String(date.getDate());
    await this.page.getByText(day, { exact: true }).click();
    await this.page.screenshot({ path: 'screenshots/busPartnerFilter/travelDate.png' });
  }

  async clickSearch() {
    await this.locators.searchButton.click();
    await this.page.screenshot({ path: 'screenshots/busPartnerFilter/searchClicked.png' });
  }

  async selectBusPartner(busPartner) {
    await this.busPartnerTab.click();
    await this.busPartnerSearchBox.click();
    await this.busPartnerSearchBox.fill(busPartner);
    await this.page.locator('#list-filter-option-container').getByText(busPartner, { exact: true }).click();
    await this.page.screenshot({ path: `screenshots/busPartnerFilter/busPartnerSelected_${busPartner}.png` });
  }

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