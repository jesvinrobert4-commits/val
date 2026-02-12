# Troubleshooting Guide

If you encounter errors when running `npm run dev`, try these steps:

## 1. Clear Cache
The build cache might be corrupted. Run:
```powershell
Remove-Item .next -Recurse -Force
```
Then try running `npm run dev` again.

## 2. Check for "SWC" Errors
If you see errors about "SWC", "triples", or "binary", it means the fast compiler isn't working on your system.
We have already added a `.babelrc` file to fix this, so verify it exists in the root folder.

## 3. Font Loading Errors
If `layout.tsx` throws errors, it might be due to font downloading issues.
Open `src/app/layout.tsx` and try commenting out the `Dancing_Script` or other fonts to see if it fixes the crash.

## 4. Install Dependencies Again (Clean Install)
If you see errors about "PostCSS", "Tailwind", or "plugins":
1. Delete the `node_modules` folder and `package-lock.json` file.
2. Run `npm install` again.
3. Verify that `node_modules` is created.

## 5. Check Terminal Output
Read the error message in your terminal carefully. It usually points to a specific file and line number.
