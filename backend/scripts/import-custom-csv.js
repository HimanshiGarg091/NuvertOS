/*
  Custom CSV Import Script for compounds.csv
  Handles the specific format: id,CompoundName,CompounrDescription,strImageSource,strImageAttribution,dateModified
*/
const fs = require('fs');
const path = require('path');
const readline = require('readline');
const dotenv = require('dotenv');
dotenv.config();

const { sequelize, Compound } = require('../models');

function parseCsvLine(line) {
  // Handle CSV with quoted fields that may contain commas
  const result = [];
  let current = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result.map((v) => v.replace(/^"|"$/g, ''));
}

async function run() {
  const csvPath = path.resolve(__dirname, '..', '..', 'compounds.csv');
  
  if (!fs.existsSync(csvPath)) {
    console.error(`❌ CSV file not found at ${csvPath}`);
    process.exit(1);
  }

  console.log(`📁 Reading CSV from: ${csvPath}`);
  
  const fileStream = fs.createReadStream(csvPath);
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

  let isHeader = true;
  let count = 0;
  const t = await sequelize.transaction();
  
  try {
    for await (const line of rl) {
      if (isHeader) {
        console.log('📋 Header:', line);
        isHeader = false;
        continue;
      }
      
      if (!line.trim()) continue;
      
      const [id, compoundName, description, imageUrl, attribution, dateModified] = parseCsvLine(line);
      
      if (!compoundName) continue; // Skip empty rows
      
      const compoundData = {
        id: id ? parseInt(id) : undefined,
        name: compoundName,
        description: description || '',
        image: imageUrl || 'https://picsum.photos/300/200?random=' + Math.floor(Math.random() * 1000)
      };
      
      console.log(`📝 Importing: ${compoundData.name}`);
      
      await Compound.upsert(compoundData, { transaction: t });
      count++;
    }
    
    await t.commit();
    console.log(`✅ Successfully imported ${count} compounds from CSV!`);
    process.exit(0);
    
  } catch (err) {
    await t.rollback();
    console.error('❌ Failed to import CSV:', err.message);
    console.error('Full error:', err);
    process.exit(1);
  }
}

run();
