To be written in powershell:-

`$env:DEBUG = "pw:api"; npx playwright test` : This is used to see the communication between the Client and the Playwright server

`$env:DEBUG = "pw:api"; npx playwright test > logs.txt 2>&1` : To store logs in txt file

`$env:DEBUG = "pw:api"; npx tsx src/pwbasics.ts > logs.txt 2>&1` : To store logs of our custom ts files

`npx playwright test tests/google.spec.ts` : To run only specific ts file
