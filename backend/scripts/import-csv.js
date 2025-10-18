/**
 * ✅ FAST & RELIABLE CSV IMPORT SCRIPT USING csv-parser
 * This will import all compounds from compounds.csv into MySQL.
 */

const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const dotenv = require('dotenv');
dotenv.config();

const { sequelize, Compound } = require('../models');

async function run() {
  const csvPath = process.env.CSV_PATH || path.resolve(__dirname, '..', '..', 'compounds.csv');
  console.log('📄 Using CSV file path:', csvPath);

  if (!fs.existsSync(csvPath)) {
    console.error(`❌ CSV file not found at: ${csvPath}`);
    process.exit(1);
  } else {
    console.log('✅ CSV file found. Starting import...');
  }

  let count = 0;
  const compounds = [];

  fs.createReadStream(csvPath)
    .pipe(csv())
    .on('data', (row) => {
      count++;
      compounds.push({
        id: row.id ? Number(row.id) : undefined,
        CompoundName: row.CompoundName || '',
        CompoundDescription: row.CompoundDescription || '',
        strImageSource: row.strImageSource || '',
        dateModified: row.dateModified ? new Date(row.dateModified) : null
      });
    })
    .on('end', async () => {
      console.log(`🔍 Parsed ${count} rows. Inserting into database...`);

      try {
        await sequelize.transaction(async (t) => {
          for (const compound of compounds) {
            await Compound.upsert(compound, { transaction: t });
          }
        });

        console.log(`✅ Successfully imported ${count} compounds into MySQL!`);
        process.exit(0);
      } catch (err) {
        console.error('❌ Failed to insert into database:', err);
        process.exit(1);
      }
    })
    .on('error', (err) => {
      console.error('❌ Error reading CSV:', err);
      process.exit(1);
    });
}

run();
