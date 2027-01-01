SurveyCAD desktop app (Windows .exe and Mac .app)
===================================================

This folder wraps the SurveyCAD page in a desktop window (Electron).
GitHub builds the installers for you, so you do not need to install anything.

WHAT IS IN THIS FOLDER
  index.html                         the whole SurveyCAD program
  JRJ_Template_AREA_Classic-8.xlsx   your JRJ workbook; the app fills it when you export JRJ Excel
  gazetteer.json                     districts, counties, sub-counties, parishes and villages (from your gazetteer_1.csv)
  main.js, preload.js, package.json  the desktop window and the build settings
  build/icon.png                     the program icon
  .github/workflows/build.yml        tells GitHub how to build the installers

BUILD THE INSTALLERS (about 10 minutes)
1. On github.com choose New repository. Name it surveycad-desktop. Choose Private. Create it.
2. Choose "uploading an existing file". Drag in EVERYTHING from this folder, including the
   build folder and the .github folder. Commit.
   If the .github folder does not upload: Add file > Create new file, type the name
   .github/workflows/build.yml and paste the text of that file.
3. Open the Actions tab. For Windows choose "Build Windows app", then Run workflow.
   For a Mac choose "Build Mac app", then Run workflow (only on a day Mac machines are free;
   if it fails with "job was not acquired", simply run it again later).
4. When the run turns green, go back to the main page of the repository. On the right side,
   under Releases, open the newest release. Download from "Assets":
   - the Windows .exe (installer, and a portable one)
   - the Mac .dmg
   The installers are on the Releases page, not under Artifacts, so GitHub's free artifact
   storage limit no longer matters.
5. Install it.
   Windows: if "Windows protected your PC" appears, choose More info > Run anyway.
   Mac: drag SurveyCAD to Applications. The first time, right-click it and choose Open.

UPDATE LATER
Replace index.html (and the xlsx if you change the template) in the repository, then run
the workflow again. Your projects stay on the computer when you install the new version.

JRJ EXPORTS
File > "JRJ job details, Excel and PDF..." fills in the job details and makes:
  - JRJ Excel: your template with the stations and parcels filled in. It keeps all its formulas.
  - JRJ PDF: the pages in the order of the table of contents, with your index diagram at its page.
The template is read from this folder, so nothing needs to be chosen.
