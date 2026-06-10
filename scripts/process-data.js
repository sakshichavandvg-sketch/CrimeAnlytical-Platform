const fs = require('fs');
const path = require('path');
const Papa = require('papaparse');

const dataDir = path.join(__dirname, '../src/data');
const processedDir = path.join(dataDir, 'processed');

if (!fs.existsSync(processedDir)) {
  fs.mkdirSync(processedDir, { recursive: true });
}

function processData1() {
  const content = fs.readFileSync(path.join(dataDir, 'data 1.csv'), 'utf8');
  const result = Papa.parse(content, { header: true, skipEmptyLines: true });
  
  const validDistricts = [];
  result.data.forEach(row => {
    const name = row['DISTRICT/UNITS'];
    if (name && name !== 'Commissionerates' && name !== 'Central Range' && name !== 'Eastern Range' && 
        name !== 'Western Range' && name !== 'Northern Range' && name !== 'North Eastern Range' && 
        name !== 'Southern Range' && name !== 'Ballari Range' && name !== 'Karnataka Railways' && 
        name !== 'Coastal Security Police' && name !== 'CID' && name !== 'Total' && name.trim() !== '') {
      
      const district = {
        name: name.trim(),
        murder: parseInt(row['MURDER']) || 0,
        attemptToMurder: parseInt(row['ATTEMPT TO MURDER']) || 0,
        rape: parseInt(row['RAPE']) || 0,
        dacoity: parseInt(row['DACOITY']) || 0,
        robbery: parseInt(row['ROBBERY']) || 0,
        burglaryDay: parseInt(row['BURGLARY-DAY']) || 0,
        burglaryNight: parseInt(row['BURGLARY-NIGHT']) || 0,
        theft: parseInt(row['THEFT']) || 0,
        riots: parseInt(row['RIOTS']) || 0,
        casesOfHurt: parseInt(row['CASES OF HURT']) || 0,
        crueltyByHusband: parseInt(row['CRUELTY BY HUSBAND']) || 0,
        dowryDeaths: parseInt(row['DOWRY DEATHS']) || 0,
        fatalMotorAccidents: parseInt(row['FATAL MOTOR ACCIDENTS']) || 0,
        nonFatalMotorAccidents: parseInt(row['NON-FATAL MOTOR ACCIDENTS']) || 0,
        molestation: parseInt(row['MOLESTATION']) || 0,
        scSt: parseInt(row['SC/ST']) || 0,
        gambling: parseInt(row['GAMBLING']) || 0,
        dpAct: parseInt(row['DP ACT']) || 0,
        cyberCrime: parseInt(row['CYBER CRIME']) || 0,
        pocso: parseInt(row['POCSO']) || 0,
        pocsoRape: parseInt(row['POCSO RAPE']) || 0,
      };
      
      district.totalCrimes = 
        district.murder + district.rape + district.dacoity + district.robbery + 
        district.burglaryDay + district.burglaryNight + district.theft + district.riots + 
        district.casesOfHurt + district.cyberCrime + district.pocso + district.scSt + district.molestation;

      validDistricts.push(district);
    }
  });

  fs.writeFileSync(path.join(processedDir, 'district-crimes.json'), JSON.stringify(validDistricts, null, 2));
  console.log('Processed data 1.csv -> district-crimes.json');
}

function processData2() {
  const content = fs.readFileSync(path.join(dataDir, 'data 2.csv'), 'utf8');
  const result = Papa.parse(content, { header: true, skipEmptyLines: true });
  
  const sllStats = [];
  result.data.forEach(row => {
    const head = row['Head of Crime'];
    const count = parseInt(row['2024']);
    if (head && !head.includes('Sub Total') && !head.includes('Total') && !isNaN(count)) {
      sllStats.push({ category: head.trim(), count });
    }
  });

  fs.writeFileSync(path.join(processedDir, 'sll-crimes.json'), JSON.stringify(sllStats, null, 2));
  console.log('Processed data 2.csv -> sll-crimes.json');
}

function processData3() {
  const content = fs.readFileSync(path.join(dataDir, 'data 3.csv'), 'utf8');
  const result = Papa.parse(content, { header: true, skipEmptyLines: true });
  
  const trends = [];
  result.data.forEach(row => {
    const majorHead = row['MAJOR HEADS'];
    const minorHead = row['MINOR HEADS'];
    const currentYearUptoMonth = parseInt(row['During the current year upto the end of month under review']) || 0;
    const prevYearMonth = parseInt(row['During the corresponding month of previous year']) || 0;
    const prevMonth = parseInt(row['During the previous month']) || 0;
    const currentMonth = parseInt(row['During the current month']) || 0;

    if (majorHead && minorHead && majorHead !== 'NA') {
      trends.push({
        majorHead: majorHead.trim(),
        minorHead: minorHead.trim(),
        currentYearTotal: currentYearUptoMonth,
        prevYearMonth,
        prevMonth,
        currentMonth
      });
    }
  });

  fs.writeFileSync(path.join(processedDir, 'temporal-trends.json'), JSON.stringify(trends, null, 2));
  console.log('Processed data 3.csv -> temporal-trends.json');
}

processData1();
processData2();
processData3();
console.log('All data processed successfully.');
