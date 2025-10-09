import { test, expect } from "@playwright/test";
import { BrowserUtils } from "../utils/BrowserUtils.js";
import { LoginPage } from "../pages/loginPage.js";
import { BusSearchPage } from "../pages/busSearchPage.js";
import { BusSearchBlankPage } from "../pages/busSearchBlankPage.js";
import { BusSearchInvalidPage } from "../pages/busSearchInvalidPage.js";
import { BusSortByPricePage } from "../pages/busSortByPricePage.js";
import { BusFilterClearAllPage } from "../pages/busFilterClearAllPage.js";
import { BusPartnerFilterPage } from "../pages/busPartnerFilterPage.js";
import { BusFilterByTypePage } from "../pages/busFilterByTypePage.js";
import { busSearchData, busPartnerData, filterByTypeData, busSearchInvalidData, sortByPriceData} from "../utils/inputReader.js";
import jsonData from "../data/inputReader.json";


const browsers = ["chromium", "firefox", "webkit"];
const busSearchTestData = busSearchData();
const busPartnerTestData = busPartnerData();
const filterByTypeTestData = filterByTypeData();
const sortByPriceTestData = sortByPriceData();

for (const browser of browsers) {
  test.describe(`Bus Search Module Tests on ${browser}`, () => {
    let browserUtils;
    let page;

    test.beforeEach(async ({baseURL}) => {
      browserUtils = new BrowserUtils();
      page = await browserUtils.launchBrowser(browser);
      await page.goto(baseURL); 
    });

    test.afterEach(async () => {
      await browserUtils.closeBrowser();
    });

    test(`Valid bus search inputs on ${browser}`, async ({}, testInfo) => {
      const busSearch = new BusSearchPage(page);
      for (const { sourceCity, destinationCity, travelDate } of busSearchTestData) {
        await busSearch.enterSourceCity(sourceCity);
        await busSearch.enterDestinationCity(destinationCity, testInfo);
        await busSearch.selectTravelDate(travelDate);
        await busSearch.clickSearch(testInfo);
        await busSearch.busResultsDisplayed();
      }
    });

    test(`Blank bus search input on ${browser}`, async ({}, testInfo) => {
      const busSearchBlank = new BusSearchBlankPage(page);
      for (const { travelDate } of busSearchTestData) {
        await busSearchBlank.enterSourceCity();
        await busSearchBlank.enterDestinationCity(testInfo);
        await busSearchBlank.selectTravelDate(travelDate);
        await busSearchBlank.clickSearch(testInfo);
        await busSearchBlank.errorDisplayed();
      }
    });

    //Invalid inputs should trigger error handling
    test.only(`Verifying bus search functionality with invalid inputs` , async ({ page }, testInfo) => {
      const busSearchInvalid = new BusSearchInvalidPage(page);
      for (const { sourceCity, destinationCity, travelDate } of jsonData.inputData) {
        console.log(`Testing invalid search with source: ${sourceCity}, destination: ${destinationCity}, date: ${travelDate}`);
        await busSearchInvalid.enterSourceCity(sourceCity);
        await busSearchInvalid.enterDestinationCity(destinationCity, testInfo);
        await busSearchInvalid.selectTravelDate(travelDate);
        await busSearchInvalid.clickSearch(testInfo);
        await busSearchInvalid.errorDisplayed(); 
      }
    });

    test(`Sort by price functionality on ${browser}`, async ({}, testInfo) => {
      const busSortByPrice = new BusSortByPricePage(page);
      for (const { sourceCity, destinationCity, travelDate } of sortByPriceTestData) {
        await busSortByPrice.enterSourceCity(sourceCity);
        await busSortByPrice.enterDestinationCity(destinationCity, testInfo);
        await busSortByPrice.selectTravelDate(travelDate);
        await busSortByPrice.clickSearch(testInfo);
        await busSortByPrice.sorting();
        await busSortByPrice.sortResultsDisplayed();
      }
    });

    test(`Clear all filters on ${browser}`, async ({}, testInfo) => {
      const busFilterClearAll = new BusFilterClearAllPage(page);
      for (const { sourceCity, destinationCity, travelDate } of busSearchTestData) {
        await busFilterClearAll.enterSourceCity(sourceCity);
        await busFilterClearAll.enterDestinationCity(destinationCity, testInfo);
        await busFilterClearAll.selectTravelDate(travelDate);
        await busFilterClearAll.clickSearch();
        await busFilterClearAll.applyFilter();
        await busFilterClearAll.clearAll(testInfo);
        await busFilterClearAll.assertFiltersCleared();
      }
    });

    test(`Bus partner filter on ${browser}`, async ({}, testInfo) => {
      const busPartnerFilter = new BusPartnerFilterPage(page);
      for (const { sourceCity, destinationCity, travelDate, busPartner } of busPartnerTestData) {
        await busPartnerFilter.enterSourceCity(sourceCity);
        await busPartnerFilter.enterDestinationCity(destinationCity, testInfo);
        await busPartnerFilter.selectTravelDate(travelDate);
        await busPartnerFilter.clickSearch(testInfo);
        await busPartnerFilter.selectBusPartner(busPartner);
        await busPartnerFilter.assertBusPartner(busPartner);
      }
    });

    test(`Bus type filter on ${browser}`, async ({}, testInfo) => {
      const busFilterByType = new BusFilterByTypePage(page);
      for (const { sourceCity, destinationCity, travelDate, busType } of filterByTypeTestData) {
        await busFilterByType.enterSourceCity(sourceCity);
        await busFilterByType.enterDestinationCity(destinationCity, testInfo);
        await busFilterByType.selectTravelDate(travelDate);
        await busFilterByType.clickSearch(testInfo);
        await busFilterByType.selectBusType(busType);
        await busFilterByType.assertBusType(busType);
      }
    });
  });
}