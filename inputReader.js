//inputReader.js
import * as data from "xlsx";
import path from "path";
import fs from "fs";


export function BusSearchData() {
  const filePath = path.join(__dirname, "../data/busSearchInput2.xlsx");
  const file = data.readFile(filePath);
  const sheetName = file.SheetNames[0];
  const sheet = file.Sheets[sheetName];
  const jsonData = data.utils.sheet_to_json(sheet);
  return jsonData
}

export function BusPartnerData() {
  const filePath = path.join(__dirname, "../data/busSearchInput2.xlsx");
  const file = data.readFile(filePath);
  const sheetName = file.SheetNames[1];
  const sheet = file.Sheets[sheetName];
  const jsonData = data.utils.sheet_to_json(sheet);
  return jsonData
}

export function FilterByTypeData() {
  const filePath = path.join(__dirname, "../data/busSearchInput2.xlsx");
  const file = data.readFile(filePath);
  const sheetName = file.SheetNames[2];
  const sheet = file.Sheets[sheetName];
  const jsonData = data.utils.sheet_to_json(sheet);
  return jsonData
}

export function BusSearchInvalidData() {
  const testDataJSON = JSON.parse(fs.readFileSync("C:/Users/harshinh/Desktop/Sprint/data/inputReader.json")); 
  return testDataJSON
}