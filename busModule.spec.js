// busModule.spec.js
import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/loginPage.js";
import { BusSearchPage } from "../pages/busSearchPage.js";
import { BusSearchBlankPage } from "../pages/busSearchBlankPage.js";
import { BusSearchInvalidPage } from "../pages/busSearchInvalidPage.js";
import { BusSortByPricePage } from "../pages/busSortByPricePage.js";
import { BusFilterClearAllPage } from "../pages/busFilterClearAllPage.js";
import { BusPartnerFilterPage } from "../pages/busPartnerFilterPage.js";
import { BusFilterByTypePage } from "../pages/busFilterByTypePage.js";
import { BusSearchData, BusPartnerData, FilterByTypeData, BusSearchInvalidData} from "../utils/inputReader.js";
import fs from "fs";

// Load test data
const busSearchTestData = BusSearchData();
const busPartnerData = BusPartnerData();
const filterByTypeData = FilterByTypeData();
const busSearchInvalidData = BusSearchInvalidData();

test.describe("Bus Search Module Tests", () => {
  // test.beforeEach(async ({ page }) => {
  //   const loginPage = new LoginPage(page); 
  //   await loginPage.login();               
  // });
  let busSearch;
  test.beforeEach(async ({ page }) => {
    busSearch = new BusSearchPage(page);
    await busSearch.navigate();
  });

  //Verifying bus search functionality with correct inputs
  test.only('Search buses for multiple city pairs and dates', async ({ page }) => {
    const busSearch = new BusSearchPage(page);
    for (const { sourceCity, destinationCity, travelDate } of busSearchTestData) {
      console.log(`Testing from ${sourceCity} to ${destinationCity} on ${travelDate}`);
      await busSearch.enterSourceCity(sourceCity);
      await busSearch.enterDestinationCity(destinationCity);
      await busSearch.selectTravelDate(travelDate);
      await busSearch.clickSearch();
      await busSearch.busResultsDisplayed();
    }
  });

  // Verifying bus search functionality with blank input
  test('Verify bus blank search functionality for multiple travel dates', async ({ page }) => {
    const busSearchBlank = new BusSearchBlankPage(page);
    for (const { travelDate } of busSearchTestData) {
      console.log(`Testing blank search on ${travelDate}`);
      await busSearchBlank.enterSourceCity();
      await busSearchBlank.enterDestinationCity();
      await busSearchBlank.selectTravelDate(travelDate);
      await busSearchBlank.clickSearch();
      await busSearchBlank.errorDisplayed();
    }
  });

  //Verifying bus search functionality with invalid inputs
  test('Verify invalid data search for multiple city pairs and dates', async ({ page }) => {
    const busSearchInvalid = new BusSearchInvalidPage(page);
    for (const { sourceCity, destinationCity, travelDate } of busSearchInvalidData) {
      console.log(`Testing invalid search with source: ${sourceCity}, destination: ${destinationCity}, date: ${travelDate}`);
      await busSearchInvalid.enterSourceCity(sourceCity);
      await busSearchInvalid.enterDestinationCity(destinationCity);
      await busSearchInvalid.selectTravelDate(travelDate);
      await busSearchInvalid.clickSearch();
    }
  });
  
  //Verifying Sort by price functionality
  test('Sort by price for multiple city pairs and dates', async ({ page }) => {
    const busSortByPrice = new BusSortByPricePage(page);
    for (const { sourceCity, destinationCity, travelDate } of busSearchTestData) {
      console.log(`Sorting by price from ${sourceCity} to ${destinationCity} on ${travelDate}`);
      await busSortByPrice.enterSourceCity(sourceCity);
      await busSortByPrice.enterDestinationCity(destinationCity);
      await busSortByPrice.selectTravelDate(travelDate);
      await busSortByPrice.clickSearch();
      await busSortByPrice.sorting();
      await busSortByPrice.sortResultsDisplayed();
    }
  });

  //Verifying Clear all filter 
  test('Clear all filters for multiple city pairs and dates', async ({ page }) => {
    const busFilterClearAll = new BusFilterClearAllPage(page);
  
    for (const { sourceCity, destinationCity, travelDate } of busSearchTestData) {
      console.log(`Clearing filters from ${sourceCity} to ${destinationCity} on ${travelDate}`);
      await busFilterClearAll.enterSourceCity(sourceCity);
      await busFilterClearAll.enterDestinationCity(destinationCity);
      await busFilterClearAll.selectTravelDate(travelDate);
      await busFilterClearAll.clickSearch();
      await busFilterClearAll.applyFilter();
      await busFilterClearAll.clearAll();
      await busFilterClearAll.assertFiltersCleared();
    }
  });

  //Verifying bus partner filter 
  test('Filter by bus partner for multiple city pairs and dates', async ({ page }) => {
  const busPartnerFilter = new BusPartnerFilterPage(page);
  for (const { sourceCity, destinationCity, travelDate, busPartner } of busPartnerData) {
    console.log(`Filtering by bus partner '${busPartner}' from ${sourceCity} to ${destinationCity} on ${travelDate}`);
    await busPartnerFilter.enterSourceCity(sourceCity);
    await busPartnerFilter.enterDestinationCity(destinationCity);
    await busPartnerFilter.selectTravelDate(travelDate);
    await busPartnerFilter.clickSearch();
    await busPartnerFilter.selectBusPartner(busPartner);
    await busPartnerFilter.assertBusPartner(busPartner);
  }
});

  // Verifying bus type filter 
  test('Filter by bus type for multiple city pairs and dates', async ({ page }) => {
    const busFilterByType = new BusFilterByTypePage(page);
    for (const { sourceCity, destinationCity, travelDate, busType } of filterByTypeData) {
      console.log(`Filtering by bus type '${busType}' from ${sourceCity} to ${destinationCity} on ${travelDate}`);
      await busFilterByType.enterSourceCity(sourceCity);
      await busFilterByType.enterDestinationCity(destinationCity);
      await busFilterByType.selectTravelDate(travelDate);
      await busFilterByType.clickSearch();
      await busFilterByType.selectBusType(busType);
      await busFilterByType.assertBusType(busType);
    }
  });
});