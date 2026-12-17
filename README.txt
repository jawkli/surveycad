SurveyCAD desktop app (Windows .exe and Mac .app)
===================================================

This folder wraps the same SurveyCAD page in a desktop window (Electron).
GitHub builds the installers for you, so you do not need to install anything.

BUILD THE INSTALLERS (about 10 minutes, once)
1. On github.com choose New repository. Name it surveycad-desktop. Choose Private. Create it.
2. Choose "uploading an existing file". Drag in EVERYTHING from this folder
   (package.json, main.js, index.html, manifest.json, the icon files, the build
   folder and the .github folder). Commit.
   If the .github folder does not upload: Add file > Create new file, type the name
   .github/workflows/build.yml and paste the text of that file.
3. Open the Actions tab, choose "Build desktop apps", then Run workflow.
4. When it turns green, open the run. At the bottom, under Artifacts, download:
   - SurveyCAD-windows-latest : the Windows installer (.exe) and a portable .exe
   - SurveyCAD-macos-latest   : the Mac disk image (.dmg), Intel and Apple chips
5. Install it.
   Windows: if "Windows protected your PC" appears, choose More info > Run anyway.
   Mac: drag SurveyCAD to Applications. The first time, right-click it and choose Open
   (or System Settings > Privacy and Security > Open Anyway). The app is not signed
   because signing costs money; it is safe because you built it yourself.

UPDATE LATER
Replace index.html in the repository with the newest one, then run the workflow again.

RUN IT ON YOUR OWN COMPUTER INSTEAD (needs Node.js from nodejs.org)
   npm install
   npm start        (opens the app)
   npm run dist     (makes the installer for the computer you are on)
A Mac app can only be built on a Mac, and a Windows .exe on Windows, which is why the
GitHub method above builds both.
