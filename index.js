// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel

/*
 * Developed for Anunzio International by Anzul Aqeel
 * Contact +971545822608 or +971585515742
 */

const core = require('@actions/core');
const github = require('@actions/github');

async function run() {
    try {
        const token = core.getInput('token');
        const patternStr = core.getInput('pattern') || '^(feat|fix|docs|style|refactor|test|chore): .+';
        const failureMessage = core.getInput('failure_message') || 'Invalid commit message format.';

        const regex = new RegExp(patternStr);
        const octokit = github.getOctokit(token);
        const { owner, repo, number } = github.context.issue;

        if (!number) {
            console.log('Not a PR. Skipping.');
            return;
        }

        console.log(`Linting commits in PR #${number} against pattern: ${patternStr}`);

        const { data: commits } = await octokit.rest.pulls.listCommits({
            owner,
            repo,
            pull_number: number,
            per_page: 100
        });

        let failed = false;

        for (const commit of commits) {
            const message = commit.commit.message.split('\n')[0]; // Check subject line
            console.log(`Checking commit: "${message}"`);

            if (!regex.test(message)) {
                console.error(`  [FAIL] ${failureMessage}`);
                core.error(`Commit "${message}" failed linting. ${failureMessage}`);
                failed = true;
            } else {
                console.log(`  [PASS]`);
            }
        }

        if (failed) {
            core.setFailed('One or more commits failed linting.');
        } else {
            console.log('All commits passed!');
        }

    } catch (error) {
        core.setFailed(error.message);
    }
}

run();

// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel
