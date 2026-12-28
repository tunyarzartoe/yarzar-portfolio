#!/usr/bin/env node
/**
 * Automated script to update descriptions for all @tunyarzartoe repositories on GitHub.
 * 
 * Usage:
 *   node scripts/update-github-repos.mjs <YOUR_GITHUB_TOKEN>
 * or
 *   GITHUB_TOKEN=your_token node scripts/update-github-repos.mjs
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { REPO_DESCRIPTIONS, getRepoDescription } from '../app/constants/repoDescriptions.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read token from CLI argument, env var, or .env.local
let token = process.argv[2] || process.env.GITHUB_TOKEN;

if (!token) {
  try {
    const envPath = path.resolve(__dirname, '../.env.local');
    if (fs.existsSync(envPath)) {
      const envContent = fs.readFileSync(envPath, 'utf8');
      const match = envContent.match(/GITHUB_TOKEN\s*=\s*(.+)/);
      if (match) {
        token = match[1].trim();
      }
    }
  } catch (err) {
    // Ignore error reading .env.local
  }
}

const OWNER = 'tunyarzartoe';

async function fetchUserRepos() {
  const repos = [];
  let page = 1;
  const perPage = 100;

  console.log(`🔍 Fetching public repositories for @${OWNER}...`);

  while (true) {
    const res = await fetch(`https://api.github.com/users/${OWNER}/repos?per_page=${perPage}&page=${page}`, {
      headers: {
        'Accept': 'application/vnd.github.v3+json',
        'User-Agent': 'YarZarPortfolio-Updater',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
      }
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Failed to fetch repositories (HTTP ${res.status}): ${errText}`);
    }

    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) break;
    repos.push(...data);
    if (data.length < perPage) break;
    page++;
  }

  return repos;
}

async function updateRepoDescription(repoName, newDescription) {
  const url = `https://api.github.com/repos/${OWNER}/${repoName}`;
  const res = await fetch(url, {
    method: 'PATCH',
    headers: {
      'Accept': 'application/vnd.github.v3+json',
      'Authorization': `Bearer ${token}`,
      'User-Agent': 'YarZarPortfolio-Updater',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      description: newDescription
    })
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(`HTTP ${res.status} - ${err.message || 'Unknown error'}`);
  }

  return await res.json();
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
  console.log('========================================================');
  console.log('🚀 GitHub Repository Description Bulk Updater');
  console.log(`👤 Owner: ${OWNER}`);
  console.log('========================================================\n');

  if (!token) {
    console.error('❌ Error: No GitHub Personal Access Token provided.');
    console.log('\nTo update repository descriptions on GitHub, you need a Personal Access Token with repo write permissions.');
    console.log('👉 Create one at: https://github.com/settings/tokens/new');
    console.log('   - Note: "Repo Description Updater"');
    console.log('   - Scopes: Select [x] repo (Full control of private repositories & public repo edit)');
    console.log('\nThen run:');
    console.log('   node scripts/update-github-repos.mjs <YOUR_NEW_TOKEN>\n');
    process.exit(1);
  }

  try {
    const repos = await fetchUserRepos();
    console.log(`📦 Found ${repos.length} repositories.\n`);

    let updatedCount = 0;
    let skippedCount = 0;
    let failedCount = 0;

    for (let i = 0; i < repos.length; i++) {
      const repo = repos[i];
      const repoName = repo.name;
      const currentDesc = repo.description;
      const targetDesc = getRepoDescription(repoName, repo.language, currentDesc);

      // Only update if current description is empty or missing, or explicitly mapped
      const isMapped = Object.prototype.hasOwnProperty.call(REPO_DESCRIPTIONS, repoName);
      const needsUpdate = !currentDesc || currentDesc.trim() === '' || (isMapped && currentDesc !== targetDesc);

      if (!needsUpdate) {
        console.log(`[${i + 1}/${repos.length}] ⏭️  Skipping ${repoName}: Already has description.`);
        skippedCount++;
        continue;
      }

      process.stdout.write(`[${i + 1}/${repos.length}] 🔄 Updating ${repoName}... `);

      try {
        await updateRepoDescription(repoName, targetDesc);
        console.log('✅ Success!');
        console.log(`    ↳ "${targetDesc}"`);
        updatedCount++;
        await sleep(350); // slight delay to be gentle with GitHub rate limits
      } catch (err) {
        console.log(`❌ Failed: ${err.message}`);
        failedCount++;
        if (err.message.includes('403') || err.message.includes('Resource not accessible')) {
          console.error('\n⚠️  PERMISSION ERROR DETECTED:');
          console.error('The provided GitHub token does not have write access to edit repositories.');
          console.error('👉 Please generate a Classic Token with `repo` scope or Fine-grained token with "Administration: Read and Write" permissions at:');
          console.error('   https://github.com/settings/tokens/new\n');
          break;
        }
      }
    }

    console.log('\n========================================================');
    console.log(`🎉 Finished processing ${repos.length} repositories.`);
    console.log(`   ✅ Updated: ${updatedCount}`);
    console.log(`   ⏭️  Skipped: ${updatedCount === 0 && failedCount === 0 ? skippedCount : skippedCount}`);
    console.log(`   ❌ Failed:  ${failedCount}`);
    console.log('========================================================\n');

  } catch (err) {
    console.error('Fatal Error:', err.message);
    process.exit(1);
  }
}

main();
