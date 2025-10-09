// Import Playwright test utilities and required page objects
import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/loginPage.js";
import { BusSearchPage } from "../pages/busSearchPage.js";
import { BusSearchBlankPage } from "../pages/busSearchBlankPage.js";
import { BusSearchInvalidPage } from "../pages/busSearchInvalidPage.js";
import { BusSortByPricePage } from "../pages/busSortByPricePage.js";
import { BusFilterClearAllPage } from "../pages/busFilterClearAllPage.js";
import { BusPartnerFilterPage } from "../pages/busPartnerFilterPage.js";
import { BusFilterByTypePage } from "../pages/busFilterByTypePage.js";

// Import test data from utility and JSON file
import { busSearchData, busPartnerData, filterByTypeData, sortByPriceData } from "../utils/inputReader.js";
import jsonData from "../data/inputReader.json";
import fs from "fs";

// Load structured test data from utility functions
const busSearchTestData = busSearchData();
const busPartnerTestData = busPartnerData();
const filterByTypeTestData = filterByTypeData();
const sortByPriceTestData = sortByPriceData();

// Group all bus search related tests under a single suite
test.describe("Bus Search Module Tests", () => {
// let busSearch;

  // Navigate to base URL before each test
  test.beforeEach(async ({ page, baseURL}) => {
    //   const loginPage = new LoginPage(page); 
    //   await loginPage.login();               
    //   busSearch = new BusSearchPage(page);
    //   await busSearch.navigate();
    await page.goto(baseURL);
  });

  // TESTCASE-1 : Valid bus search inputs should return results 
  // Description: Validate search functionality for valid bus routes
  // Created by: Harshini Bussa
  // Reviewed by: Gujjula Narasimha Reddy
  // Positive Testcase: Validate that valid source, destination, and date return search results
  // Steps:
  // - Open site
  // - Enter valid source city
  // - Enter valid destination city
  // - Select valid travel date
  // - Click on Search
  // - Verify that bus results are displayed
  test('Verifying bus search functionality with valid inputs', async ({ page }, testInfo) => {
    const busSearch = new BusSearchPage(page);
    for (const { sourceCity, destinationCity, travelDate } of busSearchTestData) {
      console.log(`Testing from ${sourceCity} to ${destinationCity} on ${travelDate}`);
      //Enter valid source city
      await busSearch.enterSourceCity(sourceCity);
      //Enter valid destination city
      await busSearch.enterDestinationCity(destinationCity, testInfo);
      //Select valid travel date
      await busSearch.selectTravelDate(travelDate);
      //Click on Search
      await busSearch.clickSearch(testInfo);
      //Verifies that bus results are displayed
      await busSearch.busResultsDisplayed(); 
    }
  });

  //TESTCASE-2 : Blank input should trigger validation error
  // Description: Validate search functionality with blank input
  // Created by: Harshini Bussa
  // Reviewed by: Gujjula Narasimha Reddy
  // Negative Testcase: Validate that blank source and destination trigger validation error
  // Steps:
  // - Open site
  // - Leave source and destination fields blank
  // - Select valid travel date
  // - Click on Search
  // - Verify that error message is displayed
  test('Verifying bus search functionality with blank input', async ({ page }, testInfo) => {
    const busSearchBlank = new BusSearchBlankPage(page);
    for (const { travelDate } of busSearchTestData) {
      console.log(`Testing blank search on ${travelDate}`);
      //Enter valid source city
      await busSearchBlank.enterSourceCity(); 
      //Enter valid destination city
      await busSearchBlank.enterDestinationCity(testInfo); 
      //Select valid travel date
      await busSearchBlank.selectTravelDate(travelDate);
      //Click on Search
      await busSearchBlank.clickSearch(testInfo);
      //Verifying Error Message
      await busSearchBlank.errorDisplayed(); 
    }
  });

  //TESTCASE-3 : Invalid inputs should trigger error handling
  // Description: Validate search functionality with invalid inputs
  // Created by: Harshini Bussa
  // Reviewed by: Gujjula Narasimha Reddy
  // Negative Testcase: Validate that invalid source, destination, or date trigger error handling
  // Steps:
  // - Open site
  // - Enter invalid source city
  // - Enter invalid destination city
  // - Select invalid travel date
  // - Click on Search
  // - Verify that error message is displayed
  test('Verifying bus search functionality with invalid inputs', async ({ page }, testInfo) => {
    const busSearchInvalid = new BusSearchInvalidPage(page);
    for (const { sourceCity, destinationCity, travelDate } of jsonData) {
      console.log(`Testing invalid search with source: ${sourceCity}, destination: ${destinationCity}, date: ${travelDate}`);
      //Enter invalid source city
      await busSearchInvalid.enterSourceCity(sourceCity);
      //Enter invalid destination city
      await busSearchInvalid.enterDestinationCity(destinationCity, testInfo);
      //Select invalid travel date
      await busSearchInvalid.selectTravelDate(travelDate);
      //Click on Search
      await busSearchInvalid.clickSearch(testInfo);
      //Verifying Error Message
      await busSearchInvalid.errorDisplayed(); 
    }
  });

  // TESTCASE-4
  // Description: Validate sorting of bus results by price
  // Created by: Harshini Bussa
  // Reviewed by: Gujjula Narasimha Reddy
  // Positive Testcase: Validate that sorting by price displays results in correct order
  // Steps:
  // - Open site
  // - Enter valid source and destination
  // - Select valid travel date
  // - Click on Search
  // - Apply sort by price
  // - Verify that results are sorted by price
  //Sort results by price and verify order
  test('Verifying Sort by price functionality', async ({ page }, testInfo) => {
    const busSortByPrice = new BusSortByPricePage(page);
    for (const { sourceCity, destinationCity, travelDate } of sortByPriceTestData) {
      console.log(`Sorting by price from ${sourceCity} to ${destinationCity} on ${travelDate}`);
      //Enter valid source city
      await busSortByPrice.enterSourceCity(sourceCity);
      //Enter valid destination city
      await busSortByPrice.enterDestinationCity(destinationCity, testInfo);
      //Select valid travel date
      await busSortByPrice.selectTravelDate(travelDate);
      //Click on Search
      await busSortByPrice.clickSearch(testInfo);
      // Apply sort by price
      await busSortByPrice.sorting();
      // Verify sorted results
      await busSortByPrice.sortResultsDisplayed(); 
    }
  });

  // TESTCASE-5 : Apply filters and then clear all filters
  // Description: Validate clearing of all applied filters
  // Created by: Harshini Bussa
  // Reviewed by: Gujjula Narasimha Reddy
  // Positive Testcase: Validate that filters can be cleared and results reset
  // Steps:
  // - Open site
  // - Enter valid source and destination
  // - Select valid travel date
  // - Click on Search
  // - Apply any filter
  // - Click on Clear All
  // - Verify that filters are removed and results are reset
  test('Verifying Clear all filter', async ({ page }, testInfo) => {
    const busFilterClearAll = new BusFilterClearAllPage(page);
    for (const { sourceCity, destinationCity, travelDate } of busSearchTestData) {
      console.log(`Clearing filters from ${sourceCity} to ${destinationCity} on ${travelDate}`);
      //Enter valid source city
      await busFilterClearAll.enterSourceCity(sourceCity);
      //Enter valid destination city
      await busFilterClearAll.enterDestinationCity(destinationCity, testInfo);
      //Select valid travel date
      await busFilterClearAll.selectTravelDate(travelDate);
      //Click on Search
      await busFilterClearAll.clickSearch();
      // Apply filter
      await busFilterClearAll.applyFilter(); 
      // Clear all filters
      await busFilterClearAll.clearAll(testInfo); 
      // Verify filters are removed
      await busFilterClearAll.assertFiltersCleared(); 
    }
  });

  // TESTCASE-6 : Filter results by bus partner and verify
  // Description: Validate filtering of bus results by bus partner
  // Created by: Harshini Bussa
  // Reviewed by: Gujjula Narasimha Reddy
  // Positive Testcase: Validate that selecting a bus partner filters results accordingly
  // Steps:
  // - Open site
  // - Enter valid source and destination
  // - Select valid travel date
  // - Click on Search
  // - Select a bus partner from filter options
  // - Verify that results match selected bus partner
  test('Verifying bus partner filter', async ({ page }, testInfo) => {
    const busPartnerFilter = new BusPartnerFilterPage(page);
    for (const { sourceCity, destinationCity, travelDate, busPartner } of busPartnerTestData) {
      console.log(`Filtering by bus partner '${busPartner}' from ${sourceCity} to ${destinationCity} on ${travelDate}`);
      //Enter valid source city
      await busPartnerFilter.enterSourceCity(sourceCity);
      //Enter valid destination city
      await busPartnerFilter.enterDestinationCity(destinationCity, testInfo);
      //Select valid travel date
      await busPartnerFilter.selectTravelDate(travelDate);
      //Click on Search
      await busPartnerFilter.clickSearch(testInfo);
      // Select bus partner filter
      await busPartnerFilter.selectBusPartner(busPartner); 
      // Verify filtered results
      await busPartnerFilter.assertBusPartner(busPartner); 
    }
  });

  // TESTCASE-7 : Filter results by bus type and verify
  // Description: Validate filtering of bus results by bus type
  // Created by: Harshini Bussa
  // Reviewed by: Gujjula Narasimha Reddy
  // Positive Testcase: Validate that selecting a bus type filters results accordingly
  // Steps:
  // - Open site
  // - Enter valid source and destination
  // - Select valid travel date
  // - Click on Search
  // - Select a bus type from filter options
  // - Verify that results match selected bus type
  test('Verifying bus type filter', async ({ page }, testInfo) => {
    const busFilterByType = new BusFilterByTypePage(page);
    for (const { sourceCity, destinationCity, travelDate, busType } of filterByTypeTestData) {
      console.log(`Filtering by bus type '${busType}' from ${sourceCity} to ${destinationCity} on ${travelDate}`);
      //Enter valid source city
      await busFilterByType.enterSourceCity(sourceCity);
      //Enter valid destination city
      await busFilterByType.enterDestinationCity(destinationCity, testInfo);
      //Select valid travel date
      await busFilterByType.selectTravelDate(travelDate);
      //Click on Search
      await busFilterByType.clickSearch(testInfo);
      // Select bus type filter
      await busFilterByType.selectBusType(busType);
      // Verify filtered results 
      await busFilterByType.assertBusType(busType); 
    }
  });
});