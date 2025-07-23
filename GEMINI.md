# Project Documentation: COA Checker + Converter / Budget Generator

## 1. Project Overview

This web application, "COA Checker + Converter / Budget Generator," is designed to streamline the process of validating Chart of Accounts (COA) data from Excel, identifying discrepancies and duplicates, and generating various budget reports. It provides a user-friendly interface for inputting data, selecting relevant organizational units (SBUs and Departments), and viewing processed outputs in different formats.

## 2. Technology Stack

*   **Frontend:** HTML, CSS, JavaScript
*   **Libraries:**
    *   `xlsx.full.min.js`: For Excel import/export functionality.
*   **Backend/Data Persistence (Implied):** A local server (e.g., `json-server`) is assumed to be running at `http://localhost:3000` to handle API requests for saving and retrieving data from `db.json`.

## 3. Core Components & Files

### 3.1. `index.html` (UI Structure)

This is the main entry point of the application, defining the user interface.

*   **Header (`.main-header`):** Displays the application title and subtitle.
*   **Navigation (`.main-nav`):** Provides links to different sections/pages:
    *   `index.html` (Home)
    *   `duplicates.html` (Dept. Bermasalah - Problematic Departments)
    *   `completed.html` (Tugas Selesai - Completed Tasks)
    *   `blank_nominals.html` (COA Nominal Kosong - Empty Nominal COA)
*   **Main Content (`.container`):** Divided into two columns:
    *   **Input Column (`.column.card` - left):**
        *   **Data Input (`textarea#input`):** A text area for pasting Excel data (expected format: `code <tab> name <tab> 12 nominals`). Triggers `checkMismatch()` on input.
        *   **Department Selection:**
            *   `input#deptSearch`: Search field to filter department options. Triggers `filterDepts()` on keyup.
            *   `select#dept`: Dropdown for selecting a department. Triggers `checkMismatch()` and `generatePivotTable()` on change.
        *   **SBU Selection (`.sbu-section`, `div#sbuCheckboxes`):** A group of checkboxes for different SBUs (e.g., KPNJ, ISA, BIMR). Selecting a checkbox triggers `loadSBUData()`.
        *   **Action Buttons (`.button-group`):**
            *   "📈 View Excel" (`generatePivotTable()`): Generates an Excel-like table.
            *   "📈 View Odoo" (`generateMonthlyReport()`): Generates an Odoo-compatible monthly report.
            *   "Lihat COA Ganda Tersimpan" (links to `duplicates.html`): Opens a new window to view saved duplicate COA data.
            *   "Lihat Tugas Selesai" (links to `completed.html`): Opens a new window to view completed tasks.
            *   "COA Nominal Kosong" (links to `blank_nominals.html`): Opens a new window to view COA with empty nominals.
    *   **Output Column (`.column.card` - right):**
        *   **Output Tabs (`.output-tabs`):** Buttons to switch between different output views:
            *   "❌ COA Tidak Dikenal" (`tab1`): Displays unknown COA codes.
            *   "⚠️ Tidak Syncron" (`tab2`): Displays COA codes with name mismatches.
            *   "🚫 COA Ganda" (`tab3`): Displays duplicate COA codes.
            *   "📋 Hasil Filter" (`tab4`): Displays the filtered and converted data.
            *   "📊 Tabel" (`tab5`): Displays the data in a formatted HTML table.
        *   **Tab Content (`.tab-content`):**
            *   `div#fullMismatch` (for `tab1`): Pre-formatted text area for unknown COA codes.
            *   `div#nameMismatch` (for `tab2`): Container for name mismatch details, including checkboxes for user interaction.
            *   `div#duplicate-list-container` (for `tab3`): Container for displaying duplicate COA codes and interaction options.
            *   `button#saveDuplicatesBtn`: Button to save duplicate COA data.
            *   `pre#output` (for `tab4`): Pre-formatted text area for filtered output.
            *   `div#table-output` (for `tab5`): Container for the generated HTML table.
            *   **Action Buttons (for `tab5`):**
                *   "📋 Copy Hasil" (`copyOutput()`): Copies the generated output to clipboard.
                *   "📊 Export Format Budget Odoo" (`exportToExcel()`): Exports the output to an Excel file.
                *   "✅ Tandai sebagai Selesai" (`markCurrentTaskAsCompleted()`): Marks the current task as completed.
*   **Script Includes:** Links to various SBU-specific JavaScript files and `index.js`.

### 3.2. `index.js` (Client-Side Logic)

This is the core JavaScript file containing the application's logic, data processing, and UI interactions.

*   **Global Variables:**
    *   `filteredLines`: Stores processed input lines, with flags for removal.
    *   `overrideWithInputName`: Object to track which COA names should use the input name instead of the reference name.
    *   `duplicateCoaByDept`: Stores identified duplicate COA codes, grouped by department.
    *   `ignoredDuplicateCoa`: Set of COA codes that the user has chosen to ignore as duplicates.
    *   `sbuData`: An object mapping SBU keys (e.g., `kpnj`, `isa`) to their names and corresponding department data arrays (e.g., `departmentsKpnj`).
*   **`loadSBUData()`:**
    *   Clears existing department options in `select#dept`.
    *   Iterates through selected SBU checkboxes.
    *   Concatenates department data from the corresponding SBU JavaScript files (e.g., `sbu/kpnj.js`, `sbu/isa.js`).
    *   **Default Behavior:** If no SBU checkbox is selected, it defaults to `sbuData.bimr.departments` and checks the "PT Berlian Inti Mekar - Rengat" checkbox.
    *   Populates `select#dept` with the combined department options.
    *   Calls `filterDepts()` and `checkMismatch()` to update the UI.
*   **`bulan` Array:** A constant array defining month start and end dates for 2025, used in report generation.
*   **`filterDepts()`:**
    *   Filters the options in `select#dept` based on the text entered in `input#deptSearch`.
*   **`checkMismatch()`:**
    *   **Data Parsing:** Reads data from `textarea#input`, splits it into lines, and parses each line into COA code, name, and 12 nominal values.
    *   **Filtering:** Filters out lines where the COA code ends with `.00` or where the last part of the code is not a numeric value (e.g., `70.11.00.0000.05` is kept, `70.11.00.0000.00` is removed).
    *   **COA Validation:**
        *   Compares input COA codes against the `Accounts` reference map (from `sbu/data.js`).
        *   Populates `tidakDikenal` (unknown COA codes) for `tab1`.
        *   Identifies `namaBerbeda` (name mismatches) and populates `nameMismatch` for `tab2`, providing checkboxes to `toggleRemove` or `toggleNameOverride`.
    *   **Duplicate Detection:** Identifies duplicate COA codes within the input data for the currently selected department and stores them in `duplicateCoaByDept`.
    *   Calls `displayDuplicateCoa()` and `generatePivotTable()` to update the output.
*   **`displayDuplicateCoa()`:**
    *   Renders the `duplicateCoaByDept` data in `div#duplicate-list-container` (`tab3`).
    *   Includes checkboxes to `toggleIgnoreDuplicateCoa` for each duplicate entry.
    *   Manages the visibility of `button#saveDuplicatesBtn`.
*   **`saveDuplicatesToServer()`:**
    *   Collects duplicate COA data from `duplicateCoaByDept`.
    *   Sends this data as a POST request to `http://localhost:3000/duplicates`.
    *   Displays success/error alerts.
*   **`toggleRemove(index, checked)`:** Marks a specific line in `filteredLines` for removal based on user checkbox interaction in `tab2`.
*   **`toggleNameOverride(index, checked)`:** Sets a flag for a specific line to use the input name instead of the reference name when generating reports.
*   **`toggleIgnoreDuplicateCoa(dept, code, checked)`:** Adds or removes a COA code from the `ignoredDuplicateCoa` set for a given department. Triggers `generateFiltered()` and `generatePivotTable()`.
*   **`generateFiltered()`:**
    *   Re-processes `filteredLines` by removing lines marked for removal or ignored duplicates.
    *   Updates the `textarea#input` with the filtered data.
    *   Clears the `output` and `table-output` displays.
*   **`getSelectedSBU()`:** Retrieves the currently selected SBU from the checkboxes. Defaults to `kpnj` if no checkbox is selected.
*   **`generatePivotTable()`:**
    *   Generates a tab-separated string (`result`) and an HTML table (`tableResult`) for the "View Excel" output.
    *   Uses `Accounts` for COA names and applies name overrides if specified.
    *   Calculates monthly and total amounts for each COA.
    *   Formats numbers for display.
    *   Constructs the budget name, start date, end date, and company name based on the selected SBU and department.
    *   The first line of the output includes full budget details, subsequent lines only include budget line details.
    *   Updates `pre#output` and `div#table-output`.
*   **`generateMonthlyReport()`:**
    *   Generates a tab-separated string (`result`) and an HTML table (`tableResult`) for the "View Odoo" output.
    *   Similar to `generatePivotTable()` but structures the output differently, grouping by month and providing division, account code, account name, anggaran (budget), saldo (balance), and achievement.
    *   Updates `pre#output` and `div#table-output`.
*   **`copyOutput()`:** Copies the content of `pre#output` to the user's clipboard.
*   **`exportToExcel()`:**
    *   Takes the content of `pre#output`.
    *   Uses the `xlsx` library to convert the tab-separated data into an Excel workbook.
    *   Prompts the user to save the generated Excel file with a dynamic filename based on SBU and department.
*   **`markCurrentTaskAsCompleted()`:**
    *   Collects the current SBU and department.
    *   Sends this information as a POST request to `http://localhost:3000/completed_tasks`.
    *   Displays success/error alerts.
*   **`DOMContentLoaded` Event Listener:**
    *   Executes `loadSBUData()`, `checkMismatch()`, `generateFiltered()`, `generatePivotTable()` on page load to initialize the UI.
    *   Attaches event listener to `button#saveDuplicatesBtn` for `saveDuplicatesToServer()`.

### 3.3. `sbu/data.js` (COA Reference Data)

This file defines the `Accounts` array, which serves as the master list of valid COA codes and their corresponding names. This data is crucial for the `checkMismatch()` function to validate input COA codes and identify name discrepancies.

### 3.4. `sbu/*.js` (SBU-Specific Department Data)

Files like `sbu/kpnj.js`, `sbu/isa.js`, `sbu/bimr.js`, etc., are expected to define JavaScript arrays (e.g., `departmentsKpnj`, `departmentsIsa`) containing objects with `code` and `label` properties for departments specific to each SBU. These arrays are dynamically loaded and used by `loadSBUData()` to populate the department dropdown.

### 3.5. `db.json` (Local Database)

This JSON file acts as a simple local database, managed by an external server (likely `json-server`).

*   **`duplicates` array:** Stores records of identified duplicate COA codes, including the SBU, department, and details of the duplicates (COA code, name, positions in the input).
*   **`completed_tasks` array:** Stores records of tasks marked as completed, including the SBU, department, and a timestamp.

### 3.6. `style.css` (Styling)

This file contains the CSS rules for the application's visual presentation, including layout, colors, and typography.

### 3.7. Other HTML Files

*   **`duplicates.html`:** A page to display the saved duplicate COA data from `db.json`.
*   **`completed.html`:** A page to display the saved completed tasks from `db.json`.
*   **`blank_nominals.html`:** A page to display COA entries with blank nominal values.

## 4. Detailed Feature Breakdown

### 4.1. Data Input & SBU/Department Selection

The user pastes raw Excel data into a textarea. This data is expected to be tab-separated with a COA code, a COA name, and 12 monthly nominal values. The application then allows the user to select an SBU (Strategic Business Unit) and a specific department within that SBU. The SBU selection dynamically loads the relevant department list, ensuring that COA validation and report generation are contextualized to the chosen organizational unit.

### 4.2. COA Validation & Mismatch Handling

The `checkMismatch()` function is central to data validation.

*   **Unknown COA Codes:** It identifies COA codes present in the input data but not found in the `Accounts` reference list. These are displayed in the "COA Tidak Dikenal" tab.
*   **Name Discrepancies:** For COA codes that exist in the reference, it checks if the name provided in the input matches the reference name. Any discrepancies are shown in the "Tidak Syncron" tab, giving the user options to either remove the problematic line or override the reference name with the input name for the current session.
*   **Duplicate COA Codes:** The system detects if the same COA code appears multiple times within the input data for a given department. These duplicates are listed in the "COA Ganda" tab, allowing the user to ignore specific duplicates (which affects subsequent report generation) or save the list of duplicates to `db.json` for later review.

### 4.3. Output Generation

The application can generate two main types of reports:

*   **Pivot Table (Excel Format):** The `generatePivotTable()` function produces a tab-separated output suitable for pasting into Excel, along with a formatted HTML table for in-browser viewing. This report includes the budget name, company, start/end dates, and a breakdown of planned amounts per COA per month, with totals. The first line of the output contains header information, while subsequent lines only contain the budget line details.
*   **Monthly Report (Odoo Format):** The `generateMonthlyReport()` function generates a report structured for Odoo, providing a monthly breakdown of budget data, including division, account code, account name, anggaran (budget), saldo (balance), and achievement percentage.

### 4.4. Data Export & Task Management

*   **Copy Output:** Users can easily copy the generated tab-separated output to their clipboard.
*   **Export to Excel:** The application leverages the `xlsx` library to directly export the generated budget data into a downloadable Excel file, formatted for Odoo.
*   **Mark Task as Completed:** This feature allows users to record that a specific SBU and department's budget task has been processed. This information is saved to `db.json` and can be viewed on the `completed.html` page.

## 5. Data Persistence & Backend Interaction

The application interacts with a local server (expected at `http://localhost:3000`) to persist data.

*   **Saving Duplicates:** When the "Simpan data COA yg ganda" button is clicked, a POST request is sent to `/duplicates` with the identified duplicate COA data.
*   **Marking Tasks Completed:** When the "Tandai sebagai Selesai" button is clicked, a POST request is sent to `/completed_tasks` with the SBU, department, and a timestamp.
*   **Retrieving Data:** The `duplicates.html`, `completed.html`, and `blank_nominals.html` pages (and potentially the main `index.js` for initial state) fetch data from the `/duplicates`, `/completed_tasks`, and `/blank_nominals` endpoints respectively.

This setup implies the use of a tool like `json-server` to serve `db.json` as a REST API.

## 6. Assumptions & Dependencies

*   **Local Server:** A local server (e.g., `json-server`) must be running at `http://localhost:3000` to handle data persistence via `db.json`.
*   **SBU Data Files:** The JavaScript files in the `sbu/` directory (e.g., `kpnj.js`, `isa.js`) are assumed to correctly define the department arrays (`departmentsKpnj`, `departmentsIsa`, etc.) that are loaded by `index.js`.
*   **Excel Data Format:** The input Excel data is strictly expected to be tab-separated with a COA code, a COA name, and 12 nominal values.
*   **COA Reference Data:** The `sbu/data.js` file must contain a valid `Accounts` array for COA validation.

## 7. Setup/Running Instructions (for AI understanding)

To understand and interact with this application's data flow:

1.  Ensure a local server (e.g., `json-server`) is configured to serve `db.json` at `http://localhost:3000`.
2.  Open `index.html` in a web browser.
3.  Simulate user input by providing tab-separated data into the `textarea#input`.
4.  Interact with SBU checkboxes and department dropdown to observe `loadSBUData()`, `filterDepts()`, `checkMismatch()`, and report generation (`generatePivotTable()`, `generateMonthlyReport()`).
5.  Monitor network requests to `http://localhost:3000/duplicates` and `http://localhost:3000/completed_tasks` to understand data saving.
6.  Examine `db.json` to see the persisted data.
7.  Review `duplicates.html`, `completed.html`, and `blank_nominals.html` to understand how saved data is displayed.
