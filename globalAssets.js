// --- Global Formatting Functions ---
//const formatFunctions = {
if (!window.formatFunctions) {
  window.formatFunctions = {
    Dollar2: (input) => {
        const value = typeof input === "object" && input.getValue ? input.getValue() : input; // Handle Tabulator cell or raw value
        if (typeof value === "string") {
        return value; // Return the string as-is
    }
        return "$" +
            Number(value).toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            });
    },
    Dollar0: (input) => {
        const value = typeof input === "object" && input.getValue ? input.getValue() : input;
        const formatted =
            "$" +
            Number(value).toLocaleString("en-US", {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
            });
        console.log(`Dollar0 formatted: input=${value}, output=${formatted}`);
        return formatted;
    },
    Dollar4: (input) => {
        const value = typeof input === "object" && input.getValue ? input.getValue() : input;
        return "$" +
            Number(value).toLocaleString("en-US", {
                minimumFractionDigits: 4,
                maximumFractionDigits: 4,
            });
    },
    Perc0: (input) => {
        const value = typeof input === "object" && input.getValue ? input.getValue() : input;
        if (typeof value === "string") {
        return value; // Return the string as-is
    }
        return (value * 100).toFixed(0) + "%";
    },
    Perc2: (input) => {
        const value = typeof input === "object" && input.getValue ? input.getValue() : input;
        if (typeof value === "string") {
        return value; // Return the string as-is
    }
        return (value * 100).toFixed(2) + "%";
    },
    Perc4: (input) => {
        const value = typeof input === "object" && input.getValue ? input.getValue() : input;
        if (typeof value === "string") {
        return value; // Return the string as-is
    }
        return (value * 100).toFixed(4) + "%";
    },
    Text: (input) => {
        const value = typeof input === "object" && input.getValue ? input.getValue() : input;
        return value ? value.toString() : ""; // Safely handle undefined or null values
    },
    TextTest: (input) => {
        const value = typeof input === "object" && input.getValue ? input.getValue() : input;
        return (value || "").toString() + "*"; // Safely handle undefined or null values
    },
    Dec0: (input) => {
        const value = typeof input === "object" && input.getValue ? input.getValue() : input;
        return value.toLocaleString(undefined, {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        });
    },
    Dec2: (input) => {
        const value = typeof input === "object" && input.getValue ? input.getValue() : input;
        if (typeof value === "string") {
        return value; // Return the string as-is
    }
        return value.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });
    },
    Dec4: (input) => {
        const value = typeof input === "object" && input.getValue ? input.getValue() : input;
        return value.toLocaleString(undefined, {
            minimumFractionDigits: 4,
            maximumFractionDigits: 4,
        });
    },

    // SpecialDate function
    SpecialDate: (input) => {
        const value = typeof input === "object" && input.getValue ? input.getValue() : input;
        if (!value) return ""; // Return empty if no value

        if (value.includes("/")) {
            // Parse the date and convert it to Mmm Dth (st/rd/th)
            const date = new Date(value);
            const day = date.getDate();
            const month = date.toLocaleString("default", { month: "short" });

            let suffix = "th";
            if (day === 1 || day === 21 || day === 31) suffix = "st";
            if (day === 2 || day === 22) suffix = "nd";
            if (day === 3 || day === 23) suffix = "rd";

            return `${month} ${day}${suffix}`;
        } else {
            // Return text if no "/" is found
            return value;
        }
    },
};
}
const formatFunctions = window.formatFunctions;

const questionJsonUrl = "https://raw.githubusercontent.com/oxbridgeetf/chartdata/main/questions.json";

// Load JSON and assign globally
fetch(questionJsonUrl)
  .then(response => {
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return response.json();
  })
  .then(data => {
    window.questionData = data;
    console.log("Questions loaded:", window.questionData);

    // If any functions are waiting for questions to load
    if (window.onQuestionsReady && Array.isArray(window.onQuestionsReady)) {
      window.onQuestionsReady.forEach(fn => fn());
      window.onQuestionsReady = []; // Clear the queue
    }
  })
  .catch(error => {
    console.error("Failed to load questions.json:", error);
  });


/*window.loadQuestion = function(index = 0) {
  const player = GetPlayer();
  const q = window.questionData[index];
  const choices = [q.Choice1, q.Choice2, q.Choice3, q.Choice4, q.Choice5] || [];
  const letterLabels = ["A", "B", "C", "D", "E"];
  const correctLetter = q.Correct;
  const correctIndex = letterLabels.indexOf(correctLetter);
  
  const correctText = choices[correctIndex] || "";
  
  for (let i = 0; i < 5; i++) {
    const text = choices[i] || "";
    player.SetVar(`Answer${i + 1}`, text);
    player.SetVar(`ShowAns${i + 1}`, text.trim() !== "");
  }

  player.SetVar("QText", q.Question || "");
  player.SetVar("CorrectAnswerIndex", correctIndex + 1);
  const feedbackText = `The correct answer is ${correctLetter}: ${correctText}`;
  player.SetVar("incorrect", feedbackText);
}*/

// --- Global Assets Loading ---
(function() {
    function loadScript(src) {
        return new Promise(function(resolve, reject) {
            const script = document.createElement('script');
            script.src = src;
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    // Load table specifications (including IOF, IndexHeader, etc.)
    loadScript("https://oxbridgeetf.github.io/chartdata/tableSpecs.js").then(() => {
        console.log("tableSpecs.js loaded successfully.");
    }).catch(err => {
        console.error("Failed to load tableSpecs.js:", err);
    });
})();

// Define color palette for consistent use
const colorPalette = {
    highlightYellow: "#FFFF00",   // Yellow for highlighting
    highlightGreen: "#90EE90",    // Light green for success
    highlightRed: "#FF6347",      // Red for errors
    highlightBlue: "#ADD8E6",     // Light blue for informational highlights
    highlightPurple: "#D8BFD8",   // Light purple for soft highlights
    highlightOrange: "#FFA500",   // Orange for attention-grabbing highlights
    LtGreen: 'rgb(183,206,107)',
    Oxford: 'rgb(16,29,62)',
    Cadet: 'rgb(155,184,193)',
    CadetHalf: 'rgb(155,184,193,0.5)',
    Cinnabar: 'rgb(236, 74, 39)',
    CinnabarHalf: 'rgb(236, 74, 39, 0.5)',
    Robin: 'rgb(52,192,206)',
    RobinHalf: 'rgb(52,192,206, 0.5)',
    Persian: 'rgb(198,62,48)',
    PersianHalf: 'rgb(198,62,48, 0.5)',
    Columbia: 'rgb(203,216,221)',
    Alabaster: 'rgb(229,230,217)',
    AlabasterHalf: 'rgb(229,230,217,0.5)',
    Tea: 'rgb(221,232,185)',
    TeaHalf: 'rgb(221,232,185, 0.5)'

    // Add any other colors you need
};

// Export the color palette so it's available globally
window.colorPalette = colorPalette;

// --- SVG Inject Helper for Storyline Shapes ---
function insertSvgIntoShape(shapeName, svgUrl) {
    // Find the Storyline shape by its accessibility name
    const targetShape = document.querySelector(
        `[data-acc-text='${shapeName}']`
    );

    if (!targetShape) {
        console.warn(`insertSvgIntoShape: Shape '${shapeName}' not found.`);
        return;
    }

    // If this shape previously hosted a Tabulator table, destroy it cleanly
    if (targetShape._tabulatorTable && typeof targetShape._tabulatorTable.destroy === "function") {
        try {
            targetShape._tabulatorTable.destroy();
        } catch (e) {
            console.warn("insertSvgIntoShape: error destroying Tabulator table:", e);
        }
        targetShape._tabulatorTable = null;
    }

    // If there are any Chart.js canvases inside this shape, clean them up
    const canvases = targetShape.querySelectorAll("canvas");
    canvases.forEach((canvas) => {
        try {
            const inst = window.Chart?.getChart?.(canvas);
            if (inst && typeof inst.destroy === "function") {
                inst.destroy();
            }
        } catch (e) {
            console.warn("insertSvgIntoShape: error destroying Chart instance:", e);
        }
        canvas.remove();
    });

    // Clear anything else inside the shape
    while (targetShape.firstChild) {
        targetShape.removeChild(targetShape.firstChild);
    }

    // Create an <img> element that fills the shape and displays the SVG
    const img = document.createElement("img");
    img.src = svgUrl;
    img.alt = ""; // decorative; you can set a meaningful alt if needed

    img.style.width = "100%";
    img.style.height = "100%";
    img.style.display = "block";
    img.style.objectFit = "contain";   // keep aspect ratio, no distortion
    img.style.margin = "0";
    img.style.padding = "0";
    img.style.border = "none";

    targetShape.appendChild(img);
}




function highlightRow(table, rowIndex, color = 'highlightYellow', duration = null) {
    const row = table.getRows()[rowIndex];
    if (!row) return;
console.log("Up3");
    const el = row.getElement();
    const colorVal = colorPalette[color] || colorPalette.highlightYellow;

    // Apply inset box-shadow instead of backgroundColor
    el.style.transition = "box-shadow 0.3s ease";
    el.style.boxShadow = `inset 0 0 0 1000px ${colorVal}`;

    if (duration) {
        setTimeout(() => {
            el.style.boxShadow = "";
        }, duration);
    }
}

function highlightColumn(table, fieldName, color = 'highlightYellow', duration = null) {
    const colorVal = colorPalette[color] || colorPalette.highlightYellow;
    console.log('highlightColumn called');
    table.getRows().forEach(row => {
        const cell = row.getCell(fieldName);
        if (cell) {
            const el = cell.getElement();
            el.style.transition = "box-shadow 0.3s ease";
            el.style.boxShadow = `inset 0 0 0 1000px ${colorVal}`;

            if (duration) {
                setTimeout(() => {
                    el.style.boxShadow = "";
                }, duration);
            }
        }
    });
}
function highlightCellOld(table, rowIndex, fieldName, color = 'highlightYellow', duration = null) {
    const row = table.getRows()[rowIndex];
    if (!row) return;

    const cell = row.getCell(fieldName);
    if (!cell) return;

    const cellEl = cell.getElement();
    const colorVal = colorPalette[color] || colorPalette.highlightYellow;

    // Get computed padding so overlay doesn't overflow
    const style = window.getComputedStyle(cellEl);
    const paddingTop = parseFloat(style.paddingTop);
    const paddingBottom = parseFloat(style.paddingBottom);
    const paddingLeft = parseFloat(style.paddingLeft);
    const paddingRight = parseFloat(style.paddingRight);
    console.log("HybridFade");

    // Create a precise overlay
    const overlay = document.createElement("div");
    overlay.style.position = "absolute";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.right = "0";//`${paddingRight}px`;
    //overlay.style.bottom = "0";//`${paddingBottom}px`;
    overlay.style.height = '80%';
    overlay.style.backgroundColor = colorVal;
    overlay.style.pointerEvents = "none";
    //overlay.style.zIndex = "0";
    overlay.style.zIndex = "-1";
    overlay.style.borderRadius = "0px";

    // Add opacity and transition for smooth fade in/out
    overlay.style.opacity = "0";
    overlay.style.transition = "opacity 0.5s ease";

    cellEl.style.position = "relative";
    [...cellEl.children].forEach(child => {
        child.style.position = "relative";
        child.style.zIndex = "1";
    });
    cellEl.appendChild(overlay);

    // Trigger fade-in
    requestAnimationFrame(() => {
        overlay.style.opacity = "1";
    });

    if (duration) {
        setTimeout(() => {
            // fade out
            overlay.style.opacity = "0";
            setTimeout(() => {
                if (overlay.parentNode) {
                    overlay.remove();
                }
            }, 500); // match transition duration
        }, duration);
    }
}
function highlightCell(table, rowIndex, fieldName, color = 'highlightYellow', duration = null) {
    const row = table.getRows()[rowIndex];
    if (!row) return;
console.log("HighlightCellCalled");
    const cell = row.getCell(fieldName);
    if (!cell) return;

    const cellEl = cell.getElement();
    const colorVal = colorPalette[color] || colorPalette.highlightYellow;

    cellEl.style.transition = "box-shadow 0.3s ease";
    cellEl.style.boxShadow = `inset 0 0 0 1000px ${colorVal}`;

    if (duration) {
        setTimeout(() => {
            cellEl.style.boxShadow = "";
        }, duration);
    }
}

function changeCellValue(table, rowIndex, fieldName, newValue) {
    const row = table.getRows()[rowIndex];
    if (!row) return;

    const cell = row.getCell(fieldName);
    if (!cell) return;

    cell.setValue(newValue);
}

window.updateTableCell = function(containerName, rowIndex, colIndex, newValue) {
    if (typeof __svgTableDeferIfPending === "function" &&
        __svgTableDeferIfPending(containerName, () => window.updateTableCell(containerName, rowIndex, colIndex, newValue))) return;
    const container = document.querySelector(`[data-acc-text="${containerName}"]`);
    if (!container) {
        console.error("Container not found:", containerName);
        return;
    }
    
    const svg = container.querySelector('svg');
    if (!svg) {
        console.error("SVG not found in container");
        return;
    }
    
    const textElements = svg.querySelectorAll('text');
    const cellIndex = (rowIndex * 7) + colIndex;
    
    if (textElements[cellIndex]) {
        textElements[cellIndex].textContent = newValue;
        console.log(`Updated cell [${rowIndex}, ${colIndex}] to: ${newValue}`);
    } else {
        console.error("Cell not found at index:", cellIndex);
    }
};
// --- Global Functions to Highlight Rows/Cols/Cells ---
/*function highlightRow(table, rowIndex, color = 'highlightYellow', duration = null) {
    const row = table.getRows()[rowIndex];
    if (!row) return;
    const el = row.getElement();
    const colorVal = colorPalette[color] || colorPalette.highlightYellow;
    el.style.transition = "background-color 0.5s ease";
    el.style.backgroundColor = colorVal;
    if (duration) setTimeout(() => el.style.backgroundColor = "", duration);
}

function highlightColumn(table, fieldName, color = 'highlightYellow', duration = null) {
    const colorVal = colorPalette[color] || colorPalette.highlightYellow;
    table.getRows().forEach(row => {
        const cell = row.getCell(fieldName);
        if (cell) {
            const el = cell.getElement();
            el.style.transition = "background-color 0.5s ease";
            el.style.backgroundColor = colorVal;
            if (duration) setTimeout(() => el.style.backgroundColor = "", duration);
        }
    });
}

function highlightCell(table, rowIndex, fieldName, color = 'highlightYellow', duration = null) {
    const row = table.getRows()[rowIndex];
    if (!row) return;
    const cell = row.getCell(fieldName);
    if (!cell) return;
    const el = cell.getElement();
    const colorVal = colorPalette[color] || colorPalette.highlightYellow;
    el.style.transition = "background-color 0.5s ease";
    el.style.backgroundColor = colorVal;
    if (duration) setTimeout(() => el.style.backgroundColor = "", duration);
}*/

// Kill Chart.js and Tabulator cleanly
function destroyChartsAndTables() {
    // 1. Destroy Chart.js instance if it exists
    if (window.chartInstance && typeof window.chartInstance.destroy === 'function') {
        window.chartInstance.destroy();
        window.chartInstance = null;
    }

    // 2. Destroy all Tabulator tables stored in containers with _tabulatorTable
    const containers = document.querySelectorAll('[data-acc-text]');
    containers.forEach(container => {
        if (container._tabulatorTable && typeof container._tabulatorTable.destroy === 'function') {
            container._tabulatorTable.destroy();
            container._tabulatorTable = null;
        }
        container.innerHTML = ""; // Clean up the container
    });

    // 3. Remove the div that holds the canvas (for Chart.js)
    var chartDiv = document.querySelector(".chart-view");
    if (chartDiv && chartDiv.parentNode) {
        chartDiv.parentNode.removeChild(chartDiv);
    }

    console.log("All charts and all Tabulator tables destroyed.");
}

// --- Load Chartjs inside of globalAssets
function loadChartJS(callback) {
    const existing = document.querySelector("script[data-chartjs]");
    if (existing) {
        if (callback) callback();
        return;
    }

    const script = document.createElement("script");
    //script.src = "https://cdn.jsdelivr.net/npm/chart.js";  // or your preferred URL
    script.src = "https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js";  // or your preferred URL    
    script.dataset.chartjs = "true";
    script.onload = () => {
        console.log("Chart.js loaded globally.");
        if (callback) callback();
    };
    script.onerror = () => console.error("Failed to load Chart.js");
    document.head.appendChild(script);
}




// --- Global loadAssets Function ---
function loadAssets(callback) {
    // Load Montserrat font
    const fontLink = document.createElement('link');
    fontLink.href = "https://fonts.googleapis.com/css2?family=Montserrat:wght@100;200;300;400;500;600;700;800;900&display=swap";
    fontLink.rel = "stylesheet";
    // Start downloading Montserrat right away (browsers otherwise wait until text uses it),
    // so tables rarely have to wait for it.
    fontLink.onload = function () {
        try {
            document.fonts.load('400 16px "Montserrat"');
            document.fonts.load('700 16px "Montserrat"');
        } catch (e) {}
    };
    document.head.appendChild(fontLink);

    // Load Tabulator CSS
    const tabulatorCSS = document.createElement('link');
    //tabulatorCSS.href = "https://dl.dropbox.com/scl/fi/p7d4q6ytsj3fa6v67x6dg/tabulator-smw.css?rlkey=zobvcfxxdh622appw44ralt2b&st=9kkzb2ve&dl=0";
    tabulatorCSS.href = "https://oxbridgeetf.github.io/chartdata/tabulator-smw.css";
    tabulatorCSS.rel = "stylesheet";
    document.head.appendChild(tabulatorCSS);

    // Load Tabulator JS
    const tabulatorScript = document.createElement('script');
    tabulatorScript.src = "https://unpkg.com/tabulator-tables@5.3.4/dist/js/tabulator.min.js";
    tabulatorScript.onload = function () {
        console.log("Tabulator loaded.");

        // NOW load Chart.js
        loadChartJS(function () {
            console.log("Chart.js ready.");

            if (typeof callback === "function") {
                callback();
            }
        });
    };
    document.body.appendChild(tabulatorScript);
}

// --- Global loadData Function ---
// Function to load data (either CSV or JSON) and initialize Tabulator table
function loadData(url, containerName, columns, col2FormatArray = null) {
    fetch(url)
        .then(response => response.json())
        .then(jsonData => {
            const fieldCount = Object.keys(jsonData[0] || {}).length;
            console.log("Number of fields in the first record:", fieldCount);

            const cleanedData = jsonData.map(item => {
                const trimmedItem = Object.keys(item)
                    .slice(0, fieldCount)
                    .reduce((result, key) => {
                        result[key] = item[key];
                        return result;
                    }, {});
                return trimmedItem;
            });

            console.log("Cleaned Data (trimmed):", cleanedData);

            const container = document.querySelector(`[data-acc-text='${containerName}']`);
            if (!container) {
                console.error(`Container '${containerName}' not found.`);
                return;
            }

            // Retrieve the stored tableType
            const tableType = container.dataset.tableType;

            const tableInfo = tableDefinitions[tableType];
            if (!tableInfo) {
                console.error(`Table type '${tableType}' not defined.`);
                return;
            }

            const tableOptions = {
                ...tableInfo.tableOptions,
                data: cleanedData,
                columns: columns,
            };

            const table = new Tabulator(container, tableOptions);

            // Handle col2FormatArray
            if (tableType === "TwoColCustom") {
                // Use col2FormatArray passed to loadData or stored in container
                table._col2FormatArray = col2FormatArray || container._col2FormatArray || [];
            }

            container._tabulatorTable = table;
        })
        .catch(error => console.error('Error fetching the JSON file:', error));
}

// SVG Functionality
// Course-wide font multiplier for initSvgTableWithFormat tables.
// 1 = the font size in the trigger is points on the 1920x1080 slide (like a Storyline text box).
// 1.75 = close to what learners on a laptop saw before this patch (Oct 2026).
// Tables still shrink their text if needed to fit their rectangle, at any setting.
if (typeof window.SVG_TABLE_FONT_SCALE === "undefined") window.SVG_TABLE_FONT_SCALE = 1.75;

/**
 * initSvgTableWithFormat
 * Render an SVG table into a Storyline shape using ColumnNames + FormatArray + formatFunctions.
 *
 * @param {string} containerName   Storyline accessibility name (e.g. "rect1")
 * @param {string|Array<Object>} dataOrUrl  URL to .json or in-memory array of row objects
 * @param {Array<string>} ColumnNames   field names to use for columns (e.g. ["Col1","Col2"])
 * @param {Array<string>} FormatArray   format types per column (e.g. ["Text","Dollar2","Perc2"])
 * @param {Array<string>} [hdrs]        optional headers (default: ColumnNames)
 * @param {number} [fontSizePt=14]      optional font size in pt
 * @param {Array<string>} [justify]     optional alignment codes per column: ["L","C","R",...]
 * @param {boolean} [bgOxford=false]    optional Oxford Blue background
 */
function initSvgTableWithFormat(
  containerName,
  dataOrUrl,
  ColumnNames,
  FormatArray,
  headers = null,
  fontSizePt = 14,
  justify = null,
  bgOxford = false
) {
 const selector = `[data-acc-text='${containerName}']`;
  const container = document.querySelector(selector);
  if (!container) {
    console.error(`Container with accessibility name '${containerName}' not found.`);
    return;
  }

  // Clear anything previously in the container
  container.innerHTML = "";

  // Mark the table as "being drawn" so highlight calls that arrive early wait for it
  let markTableDone;
  const pendingTable = new Promise(res => { markTableDone = res; });
  container.__svgTablePending = pendingTable;
  const finishTable = () => {
    if (container.__svgTablePending === pendingTable) container.__svgTablePending = null;
    markTableDone();
  };
  setTimeout(finishTable, 10000);   // never leave highlights waiting forever

  // Basic validation
  if (!Array.isArray(ColumnNames) || ColumnNames.length === 0) {
    console.error("ColumnNames must be a non-empty array.");
    return;
  }
  const numCols = ColumnNames.length;

  // Normalize font size (pt → px)
  const ptToPx = 1.333; // approx pt→px
  const requestedFontSizePt = (fontSizePt == null ? 14 : Number(fontSizePt));
  // One course-wide multiplier for every table's font size (see SVG_TABLE_FONT_SCALE above).
  const fontScale = Number(window.SVG_TABLE_FONT_SCALE) > 0 ? Number(window.SVG_TABLE_FONT_SCALE) : 1;
  const maxFontSizePx = (isFinite(requestedFontSizePt) ? requestedFontSizePt : 14) * ptToPx * fontScale;
  let fontSizePx = maxFontSizePx; // Start with the requested size

  // Justification: normalize to ["L","C","R"] array
  let justArray;
  if (Array.isArray(justify) && justify.length === numCols) {
    justArray = justify.map(j => {
      const code = String(j || "L").toUpperCase();
      return (code === "C" || code === "R") ? code : "L";
    });
  } else {
    justArray = Array(numCols).fill("L");
  }

  // Helper to format values using your existing formatFunctions
  function formatValue(value, fmtName) {
    const fn = (window.formatFunctions && window.formatFunctions[fmtName]) || formatFunctions[fmtName] || formatFunctions.Text;
    try {
      return fn(value);
    } catch (e) {
      console.warn("Format function failed:", fmtName, e);
      return value != null ? String(value) : "";
    }
  }

  // Helper: escape XML
  function esc(str) {
    const s = String(str == null ? "" : str);
    return s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  // Size of the shape ON THE SLIDE (e.g. 1680 x 700), not its on-screen size.
  // Storyline shrinks/enlarges the whole slide to fit the window; offsetWidth/offsetHeight
  // ignore that scaling, so the table is laid out the same way at every window size.
  function slideSizeOf(el) {
    let w = Math.round(el.offsetWidth || 0);
    let h = Math.round(el.offsetHeight || 0);
    if (!(w > 10 && h > 10)) {                 // fallback: previous behaviour
      const rect = el.getBoundingClientRect();
      w = Math.round(rect.width);
      h = Math.round(rect.height);
    }
    return { w, h };
  }

  // Wait until the shape has a real size (Storyline can report 0 for a few frames)
  function waitForSizeThen(fetchAndRenderFn, tries = 30) {
    const { w, h } = slideSizeOf(container);
    if ((w > 10 && h > 10) || tries <= 0) {
      fetchAndRenderFn(w || 800, h || 400);
      return;
    }
    requestAnimationFrame(() => waitForSizeThen(fetchAndRenderFn, tries - 1));
  }

  // Is Montserrat (regular and bold) already downloaded? If not, the table is still drawn
  // straight away (no waiting), but leaves extra room so the text fits once Montserrat arrives.
  function montserratLoaded() {
    try {
      const faces = Array.from(document.fonts || []).filter(f =>
        String(f.family).replace(/["']/g, "").trim().toLowerCase() === "montserrat" && f.status === "loaded");
      const has = w => faces.some(f => String(f.weight) === w || String(f.weight) === (w === "400" ? "normal" : "bold") ||
                                       /\d+\s+\d+/.test(String(f.weight)));   // variable-weight files
      return has("400") && has("700");
    } catch (e) { return false; }
  }
  // Montserrat is up to ~24% wider than the Arial/Helvetica stand-in browsers use before it loads.
  const FALLBACK_WIDTH_FACTOR = 1.25;


  waitForSizeThen((svgWidth, svgHeight) => {
    fetch(dataOrUrl)
      .then(resp => {
        if (!resp.ok) {
          throw new Error(`Failed to fetch ${dataOrUrl}: ${resp.status} ${resp.statusText}`);
        }
        return resp.json();
      })
      .then(data => {
        if (!Array.isArray(data) || data.length === 0) {
          console.error("No data rows in JSON.");
          finishTable();
          return;
        }

        const numRows = data.length;

        // --- COLORS ---
        const COLORS = {
          persian_red: "rgb(198,62,48)",
          cadet: "rgb(155,184,193)",
          white: "rgb(255,255,255)",
          oxford: "rgb(16,29,62)",
        };

        // --- Measuring canvas for text widths ---
        const measureCanvas = document.createElement("canvas");
        const measureCtx = measureCanvas.getContext("2d");

        const headerLabels =
          Array.isArray(headers) && headers.length === numCols
            ? headers
            : ColumnNames;

        const COLUMN_GAP_EM = 0.8;   // minimum gap between columns, in multiples of the font size

        // Measure in Montserrat if it is here; otherwise measure the stand-in font and leave room.
        const widthFactor = montserratLoaded() ? 1 : FALLBACK_WIDTH_FACTOR;
        if (widthFactor !== 1) {
          try { document.fonts.load(`400 16px "Montserrat"`); document.fonts.load(`700 16px "Montserrat"`); } catch (e) {}
        }

        function measureColumns(fontPx) {
          measureCtx.font = `${fontPx}px "Montserrat", sans-serif`;
          const colWidths = new Array(numCols).fill(0);

          // headers (drawn bold, so measured bold)
          measureCtx.font = `700 ${fontPx}px "Montserrat", sans-serif`;
          for (let c = 0; c < numCols; c++) {
            const w = measureCtx.measureText(String(headerLabels[c] ?? "")).width * widthFactor;
            if (w > colWidths[c]) colWidths[c] = w;
          }

          // data
          measureCtx.font = `400 ${fontPx}px "Montserrat", sans-serif`;
          for (let r = 0; r < numRows; r++) {
            const rowObj = data[r];
            for (let c = 0; c < numCols; c++) {
              const key = ColumnNames[c];
              const fmt = FormatArray[c] || "Text";
              const raw = rowObj ? rowObj[key] : "";
              const val = (raw === null || raw === undefined) ? "" : raw;
              const txt = formatValue(val, fmt);
              if (txt === "") continue;
              const w = measureCtx.measureText(String(txt)).width * widthFactor;
              if (w > colWidths[c]) colWidths[c] = w;
            }
          }

          // Width needed = text widths + a minimum gap between neighbouring columns
          // (the gap scales with the font, so the fit maths still holds).
          const totalContentWidth = colWidths.reduce((a, b) => a + b, 0) + fontPx * COLUMN_GAP_EM * (numCols - 1);
          return { colWidths, totalContentWidth };
        }

        // --- Horizontal fit (may shrink font) ---
        const marginLeft = 0;
        const marginRight = 0;
        const tableWidth = svgWidth - marginLeft - marginRight;

        let { colWidths: colContentWidths, totalContentWidth } = measureColumns(fontSizePx);

        if (totalContentWidth > 0 && totalContentWidth > tableWidth) {
          const hScale = tableWidth / totalContentWidth;
          fontSizePx *= hScale;
          // KEY CHANGE: Enforce maximum font size
          fontSizePx = Math.min(fontSizePx, maxFontSizePx);
          ({ colWidths: colContentWidths, totalContentWidth } = measureColumns(fontSizePx));
        }

        // --- Vertical fit (may shrink font + row height) ---
        const lineFactor = 1.5;
        let rowHeight = fontSizePx * lineFactor;
        let headerRowHeight = rowHeight;

        let totalNeededHeight = headerRowHeight + numRows * rowHeight;
        if (totalNeededHeight > svgHeight && numRows > 0) {
          const vScale = svgHeight / totalNeededHeight;
          fontSizePx *= vScale;
          // KEY CHANGE: Enforce maximum font size
          fontSizePx = Math.min(fontSizePx, maxFontSizePx);
          rowHeight *= vScale;
          headerRowHeight *= vScale;

          // re-measure at final font size
          ({ colWidths: colContentWidths, totalContentWidth } = measureColumns(fontSizePx));
        }

        // --- Column layout ---
        // Normal case (as before the patch): stretch the columns in proportion to their
        // text widths to fill the shape, and place text in the whole column.
        // Tight case: if that would leave neighbouring texts closer than the minimum gap,
        // keep a gap on the right of each column and place text in the rest.
        let colW = colContentWidths.slice();
        let gapPx = fontSizePx * COLUMN_GAP_EM;
        const sumText = colW.reduce((a, b) => a + b, 0) || 1;
        let needed = sumText + gapPx * (numCols - 1);
        if (needed > tableWidth) {
          // Safety net: never wider than the shape. Text width is proportional
          // to font size, so shrinking everything by the same factor fits exactly.
          const squeeze = tableWidth / needed;
          fontSizePx *= squeeze;
          gapPx *= squeeze;
          colW = colW.map(w => w * squeeze);
          needed = tableWidth;
        }

        const colStartX = [];
        const colEndX = [];
        const colTextStartX = []; // where text may start (column start, or start plus half a gap)
        const colTextEndX = [];   // where text may reach (colEnd, or colEnd minus the gap)
        function layout(widths, gapAfter, split) {
          // split = true: half the gap on each side of every column (used when every column
          // is centered, e.g. calendars, so each number sits in the middle of its column)
          colStartX.length = colEndX.length = colTextStartX.length = colTextEndX.length = 0;
          let curX = marginLeft;
          for (let c = 0; c < numCols; c++) {
            const before = split ? gapAfter / 2 : 0;
            const after = split ? gapAfter / 2 : (c < numCols - 1 ? gapAfter : 0);
            colStartX.push(curX);
            colTextStartX.push(curX + before);
            colTextEndX.push(curX + before + widths[c]);
            curX += before + widths[c] + after;
            colEndX.push(curX);
          }
        }
        function textSpan(c, w) {             // horizontal extent of text of width w in column c
          const s0 = colTextStartX[c], e0 = colTextEndX[c], j = justArray[c];
          if (j === "R") return [e0 - w, e0];
          if (j === "C") return [(s0 + e0 - w) / 2, (s0 + e0 + w) / 2];
          return [s0, s0 + w];
        }

        // Normal layout first
        const sumW = colW.reduce((a, b) => a + b, 0) || 1;
        layout(colW.map(w => w * tableWidth / sumW), 0, false);
        let tooTight = false;
        let prev = -1;                         // compare each column with the previous non-empty one
        for (let c = 0; c < numCols && !tooTight; c++) {
          if (!colW[c]) continue;
          if (prev >= 0 && textSpan(c, colW[c])[0] - textSpan(prev, colW[prev])[1] < gapPx - 0.5) tooTight = true;
          prev = c;
        }
        const allCentered = justArray.every(j => j === "C");
        if (tooTight && allCentered) {
          // Every column centered (calendars): equal half-gaps on both sides of each column
          let neededC = sumText + gapPx * numCols;
          if (neededC > tableWidth) {
            const squeeze = tableWidth / neededC;
            fontSizePx *= squeeze;
            gapPx *= squeeze;
            colW = colW.map(w => w * squeeze);
            neededC = tableWidth;
          }
          const k = tableWidth / neededC;
          layout(colW.map(w => w * k), gapPx * k, true);
        } else if (tooTight) {
          const k = tableWidth / needed;      // >= 1: share any spare room evenly
          layout(colW.map(w => w * k), gapPx * k, false);
        }

        const topRuleY = 0;
        const headerBandHeight = headerRowHeight;
        const headerCenterY = topRuleY + headerBandHeight / 2;
        const headerDividerY = topRuleY + headerBandHeight;

        // Text position per column & alignment (no extra padding)
        function getTextPosition(colIndex, alignCode) {
          const start = colTextStartX[colIndex];
          const end = colTextEndX[colIndex];
          const center = (start + end) / 2;
          let x, anchor;
          if (alignCode === "C") {
            x = center;
            anchor = "middle";
          } else if (alignCode === "R") {
            x = end;
            anchor = "end";
          } else {
            x = start;
            anchor = "start";
          }
          return { x, anchor };
        }

        // --- BUILD SVG ---
        const svgParts = [];
        // Each table gets its own id so its text-size rules apply to it only
        // (style rules inside an SVG apply to the whole page).
        window.__svgTableSeq = (window.__svgTableSeq || 0) + 1;
        const tableId = "svgtbl-" + window.__svgTableSeq;

        // SVG root + metadata for SVGhighlight
        svgParts.push(
          `<svg id="${tableId}" width="100%" height="100%" viewBox="0 0 ${svgWidth} ${svgHeight}" ` +
            `xmlns="http://www.w3.org/2000/svg" ` +
            `data-rows="${numRows}" ` +
            `data-cols="${numCols}" ` +
            `data-header-divider-y="${headerDividerY}" ` +
            `data-row-height="${rowHeight}" ` +
            `data-margin-left="${marginLeft}" ` +
            `data-margin-right="${marginRight}" ` +
            `data-col-start-x="${colStartX.join(",")}" ` +
            `data-col-end-x="${colEndX.join(",")}">`
        );

        // Optional Oxford background
        if (bgOxford) {
          svgParts.push(
            `<rect x="0" y="0" width="${svgWidth}" height="${svgHeight}" fill="${COLORS.oxford}" />`
          );
        }

        // Styles
        svgParts.push(
          `<style>
            #${tableId} .tbl-header {
              font-family: "Montserrat", sans-serif;
              font-size: ${fontSizePx}px;
              font-weight: 700;
              fill: ${COLORS.white};
              dominant-baseline: middle;
            }
            #${tableId} .tbl-cell {
              font-family: "Montserrat", sans-serif;
              font-size: ${fontSizePx}px;
              font-weight: 400;
              fill: ${COLORS.white};
              dominant-baseline: middle;
            }
          </style>`
        );

        // Top Persian line (slightly thicker than row lines but not huge)
        const bottomStrokePx = 1.0;
        const topStrokePx = 1.35;
        svgParts.push(
          `<line x1="${marginLeft}" y1="${topRuleY}" x2="${svgWidth - marginRight}" y2="${topRuleY}" ` +
            `stroke="${COLORS.persian_red}" stroke-width="${topStrokePx}" />`
        );

        // Header labels
        for (let col = 0; col < numCols; col++) {
          const label = headerLabels[col];
          const { x, anchor } = getTextPosition(col, justArray[col]);
          svgParts.push(
            `<text x="${x}" y="${headerCenterY}" class="tbl-header" text-anchor="${anchor}">` +
              `${esc(label)}</text>`
          );
        }

        // Header bottom divider
        svgParts.push(
          `<line x1="${marginLeft}" y1="${headerDividerY}" ` +
            `x2="${svgWidth - marginRight}" y2="${headerDividerY}" ` +
            `stroke="${COLORS.cadet}" stroke-width="${bottomStrokePx}" />`
        );

        // Row dividers (Cadet, last = Persian)
        for (let i = 1; i <= numRows; i++) {
          const y = headerDividerY + rowHeight * i;
          const isLast = i === numRows;
          const color = isLast ? COLORS.persian_red : COLORS.cadet;
          svgParts.push(
            `<line x1="${marginLeft}" y1="${y}" ` +
              `x2="${svgWidth - marginRight}" y2="${y}" ` +
              `stroke="${color}" stroke-width="${bottomStrokePx}" />`
          );
        }

        // Data cells
        for (let r = 0; r < numRows; r++) {
          const rowObj = data[r];
          const centerY = headerDividerY + rowHeight * (r + 0.5);

          for (let c = 0; c < numCols; c++) {
            const key = ColumnNames[c];
            const fmt = FormatArray[c] || "Text";
            const raw = rowObj ? rowObj[key] : "";
            const val = (raw === null || raw === undefined) ? "" : raw;
            const textValue = formatValue(val, fmt);

            if (textValue === "") continue;

            const { x, anchor } = getTextPosition(c, justArray[c]);
            svgParts.push(
              `<text x="${x}" y="${centerY}" class="tbl-cell" text-anchor="${anchor}">` +
                `${esc(textValue)}</text>`
            );
          }
        }

        svgParts.push(`</svg>`);

        container.innerHTML = svgParts.join("\n");
        finishTable();
      })
      .catch(err => {
        console.error("initSvgTableWithFormat failed:", err);
        finishTable();
      });
  });
}


/**
 * SVGhighlight
 * Drop a translucent overlay on top of an SVG table rendered by initSvgTableWithFormat,
 * with fade-in and optional fade-out.
 *
 * @param {string} containerName  Storyline acc name, e.g. "rect1"
 * @param {string} kind           "Row", "Col"/"Column", or "Cell"
 * @param {number|Array} target   Row index, col index, or [rowIndex, colIndex] (0-based)
 * @param {string} colorKey       key from colorPalette, e.g. "RobinHalf", "TeaHalf"
 * @param {number} [durationMs]   optional; if set, overlay fades out and is removed after this many ms
 */
// If a table in this shape is still being drawn, run fn once it is finished and return true.
function __svgTableDeferIfPending(containerName, fn) {
  const c = document.querySelector(`[data-acc-text='${String(containerName)}']`);
  const p = c && c.__svgTablePending;
  if (!p) return false;
  p.then(() => fn());
  return true;
}

function SVGhighlight(containerName, kind, target, colorKey, durationMs) {
    if (__svgTableDeferIfPending(containerName, () => SVGhighlight(containerName, kind, target, colorKey, durationMs))) return;
    const name = String(containerName);

    const container = document.querySelector(`[data-acc-text='${name}']`);
    if (!container) {
        console.error(`SVGhighlight: container '${name}' not found.`);
        return;
    }

    const svg = container.querySelector("svg");
    if (!svg) {
        console.error(`SVGhighlight: no <svg> found inside container '${name}'.`);
        return;
    }

    // Read layout metadata from <svg>
    const rows = parseInt(svg.getAttribute("data-rows") || "0", 10);
    const cols = parseInt(svg.getAttribute("data-cols") || "0", 10);
    const headerDividerY = parseFloat(svg.getAttribute("data-header-divider-y") || "0");
    const rowHeight = parseFloat(svg.getAttribute("data-row-height") || "0");
    const marginLeft = parseFloat(svg.getAttribute("data-margin-left") || "0");
    const marginRight = parseFloat(svg.getAttribute("data-margin-right") || "0");

    let svgWidth = parseFloat(svg.getAttribute("width") || "0");
    let svgHeight = parseFloat(svg.getAttribute("height") || "0");
    if ((!svgWidth || !svgHeight) && svg.viewBox && svg.viewBox.baseVal) {
        svgWidth = svg.viewBox.baseVal.width;
        svgHeight = svg.viewBox.baseVal.height;
    }

    const colStartX = (svg.getAttribute("data-col-start-x") || "")
        .split(",")
        .filter(s => s !== "")
        .map(parseFloat);
    const colEndX = (svg.getAttribute("data-col-end-x") || "")
        .split(",")
        .filter(s => s !== "")
        .map(parseFloat);

    if (!rows || !cols || !rowHeight || colStartX.length !== cols || colEndX.length !== cols) {
        console.error("SVGhighlight: missing or invalid layout metadata on <svg>.");
        return;
    }

    // Resolve highlight color
    const palette = window.colorPalette || {};
    const colorVal = palette[colorKey] || palette.TeaHalf || "rgba(221,232,185,0.5)";

    const k = String(kind || "").toLowerCase();

    let rowIndex = null;
    let colIndex = null;

    if (k === "row") {
        rowIndex = Number(target);
        if (!(rowIndex >= 0 && rowIndex < rows)) {
            console.error("SVGhighlight: row index out of range:", rowIndex);
            return;
        }
    } else if (k === "col" || k === "column") {
        colIndex = Number(target);
        if (!(colIndex >= 0 && colIndex < cols)) {
            console.error("SVGhighlight: column index out of range:", colIndex);
            return;
        }
    } else if (k === "cell") {
        if (Array.isArray(target) && target.length === 2) {
            rowIndex = Number(target[0]);
            colIndex = Number(target[1]);
        } else {
            console.error("SVGhighlight: for 'Cell', target must be [rowIndex, colIndex].");
            return;
        }
        if (!(rowIndex >= 0 && rowIndex < rows && colIndex >= 0 && colIndex < cols)) {
            console.error("SVGhighlight: cell indices out of range:", target);
            return;
        }
    } else {
        console.error("SVGhighlight: kind must be 'Row', 'Col', or 'Cell'.");
        return;
    }

    // Compute overlay geometry
    let x, y, width, height;

    if (k === "row") {
        const rowTop = headerDividerY + rowHeight * rowIndex;
        x = colStartX[0];
        y = rowTop;
        width = colEndX[cols - 1] - colStartX[0];
        height = rowHeight;
    } else if (k === "col" || k === "column") {
        x = colStartX[colIndex];
        y = headerDividerY;
        width = colEndX[colIndex] - colStartX[colIndex];
        height = rowHeight * rows;
    } else { // cell
        const rowTop = headerDividerY + rowHeight * rowIndex;
        x = colStartX[colIndex];
        y = rowTop;
        width = colEndX[colIndex] - colStartX[colIndex];
        height = rowHeight;
    }

    const svgns = "http://www.w3.org/2000/svg";
    const overlay = document.createElementNS(svgns, "rect");
    overlay.setAttribute("x", String(x));
    overlay.setAttribute("y", String(y));
    overlay.setAttribute("width", String(width));
    overlay.setAttribute("height", String(height));
    overlay.setAttribute("fill", colorVal);
    overlay.setAttribute("fill-opacity", "1"); // we’ll control visible alpha via CSS opacity
    overlay.setAttribute("data-svg-highlight", "1");
    overlay.style.pointerEvents = "none";

    // Fade settings
    const fadeDurationMs = 400; // fade-in / fade-out duration
    overlay.style.opacity = "0";
    overlay.style.transition = `opacity ${fadeDurationMs}ms ease`;

    svg.appendChild(overlay);

    // Fade-in (next animation frame)
    requestAnimationFrame(() => {
        overlay.style.opacity = "1";
    });

    // Optional fade-out and removal
    if (typeof durationMs === "number" && durationMs > 0) {
        const visibleTime = durationMs;

        setTimeout(() => {
            // start fade-out
            overlay.style.opacity = "0";

            // remove after fade-out completes
            setTimeout(() => {
                if (overlay.parentNode) {
                    overlay.parentNode.removeChild(overlay);
                }
            }, fadeDurationMs);
        }, visibleTime);
    }
}

/**
 * SVGclearHighlights
 * Remove all SVGhighlight overlays from a given Storyline shape.
 *
 * @param {string} containerName  Storyline acc name, e.g. "rect1"
 */
function SVGclearHighlights(containerName) {
    if (__svgTableDeferIfPending(containerName, () => SVGclearHighlights(containerName))) return;
    const name = String(containerName);

    const container = document.querySelector(`[data-acc-text='${name}']`);
    if (!container) {
        console.error(`SVGclearHighlights: container '${name}' not found.`);
        return;
    }

    const svg = container.querySelector("svg");
    if (!svg) {
        console.warn(`SVGclearHighlights: no <svg> found inside container '${name}'.`);
        return;
    }

    const overlays = svg.querySelectorAll("rect[data-svg-highlight='1']");
    overlays.forEach(node => {
        if (node && node.parentNode) {
            node.parentNode.removeChild(node);
        }
    });
}

function SVGclearRowHighlight(containerName, rowNumber) {
    if (__svgTableDeferIfPending(containerName, () => SVGclearRowHighlight(containerName, rowNumber))) return;
    const name = String(containerName);
    const container = document.querySelector(`[data-acc-text='${name}']`);
    if (!container) {
        console.error(`SVGclearRowHighlight: container '${name}' not found.`);
        return;
    }
    const svg = container.querySelector("svg");
    if (!svg) {
        console.warn(`SVGclearRowHighlight: no <svg> found inside container '${name}'.`);
        return;
    }
    
    // Convert to zero-indexed
    const rowIndex = rowNumber - 1;
    
    // Find all highlight overlays
    const overlays = Array.from(svg.querySelectorAll("rect[data-svg-highlight='1']"));
    
    if (overlays.length === 0) {
        console.warn(`No highlights found`);
        return;
    }
    
    // Sort overlays by y-position to match them to rows
    overlays.sort((a, b) => {
        return parseFloat(a.getAttribute('y')) - parseFloat(b.getAttribute('y'));
    });
    
    // Remove the overlay at the specified row index
    if (overlays[rowIndex]) {
        console.log(`Removing highlight from row ${rowNumber} (index ${rowIndex})`);
        overlays[rowIndex].parentNode.removeChild(overlays[rowIndex]);
    } else {
        console.warn(`No highlight found at row ${rowNumber} (index ${rowIndex})`);
    }
}


// End SVG Functionality











// --- Global initFormattedTable Function ---
function initFormattedTable(containerName, tableType, dataOrUrl, col2FormatArray = null, columnHeaders = null) {
    const selector = `[data-acc-text='${containerName}']`;
    const container = document.querySelector(selector);
    if (!container) {
        console.error(`Container with accessibility name '${containerName}' not found.`);
        return;
    }

    if (container._tabulatorTable) {
        container._tabulatorTable.destroy();
        container._tabulatorTable = null;
    }

    container.innerHTML = "";

    const tableInfo = tableDefinitions[tableType];
    if (!tableInfo) {
        console.error(`Table type '${tableType}' not defined.`);
        return;
    }

    // Clone base columns so we don't mutate the original definition
    let finalColumns = [...tableInfo.columns];

     if (
        (tableType === "MC2" || tableType.startsWith("JustText") || tableType === "TwoColCustom") &&
        Array.isArray(columnHeaders) &&
        columnHeaders.length === finalColumns.length
    ) {
        console.log("Applying custom column headers:", columnHeaders);
        finalColumns = finalColumns.map((col, idx) => ({
            ...col,
            title: columnHeaders[idx],
        }));
    }

    // Apply col2FormatArray to override column formatters
    if (Array.isArray(col2FormatArray) && col2FormatArray.length === finalColumns.length) {
        finalColumns = finalColumns.map((col, idx) => {
            const formatType = col2FormatArray[idx];
            if (formatType && formatFunctions[formatType]) {
                return {
                    ...col,
                    formatter: formatFunctions[formatType],
                };
            }
            return col; // Use default formatter if no override
        });
    }

    const tableOptions = {
        ...tableInfo.tableOptions,
        columns: finalColumns,
    };

    if (Array.isArray(col2FormatArray)) {
        container._col2FormatArray = col2FormatArray;
    }

    container.dataset.tableType = tableType;
    console.log("Final Columns Before Tabulator Initialization:", finalColumns);
    if (typeof dataOrUrl === "string" && dataOrUrl.endsWith(".json")) {
        loadData(dataOrUrl, containerName, finalColumns);  
    } else {
        tableOptions.data = dataOrUrl;
        const table = new Tabulator(container, tableOptions);

        // Store col2FormatArray in the table for use in custom behavior
        if (Array.isArray(col2FormatArray)) {
            table._col2FormatArray = col2FormatArray;
        }

        container._tabulatorTable = table;
    }
}


function initDynamicFormattedTable(containerName, dataOrUrl, ColumnNames, FormatArray, columnHeaders = null, firstColumnWidth = null, styleVector = null) {
    const selector = `[data-acc-text='${containerName}']`;
    const container = document.querySelector(selector);
    if (!container) {
        console.error(`Container with accessibility name '${containerName}' not found.`);
        return;
    }

    if (container._tabulatorTable) {
        container._tabulatorTable.destroy();
        container._tabulatorTable = null;
    }

    container.innerHTML = "";

    // Ensure ColumnNames and FormatArray are arrays of equal length
    if (!Array.isArray(ColumnNames) || !Array.isArray(FormatArray) || ColumnNames.length !== FormatArray.length) {
        console.error("ColumnNames and FormatArray must be arrays of the same length.");
        return;
    }

    // Validate styleVector
    let rowHeight = null;
    let textSize = null;
    if (styleVector && Array.isArray(styleVector) && styleVector.length === 2) {
        [rowHeight, textSize] = styleVector;
    } else if (styleVector) {
        console.error("styleVector must be a 2x1 array [rowHeight, textSize].");
        return;
    }

    // Determine total table width
    const totalTableWidth = container.offsetWidth || 800; // Default to 800px if width cannot be determined

    // Calculate widths
    const remainingColumns = ColumnNames.length - 1;
    const remainingWidth = totalTableWidth - (firstColumnWidth || 0);
    const otherColumnWidth = remainingColumns > 0 ? Math.floor(remainingWidth / remainingColumns) : remainingWidth;

    // Dynamically create column definitions
    let finalColumns = ColumnNames.map((colName, idx) => {
        const formatType = FormatArray[idx];
        const formatterFn = formatFunctions[formatType] || formatFunctions.Text; // Default to 'Text' if format is not found

        const columnDef = {
            title: columnHeaders ? columnHeaders[idx] : colName, // Use custom headers if provided
            field: colName,
            formatter: formatterFn, // Apply the formatter
            headerSort: false, // Disable sorting by default
        };

        // Set column width
        if (idx === 0 && firstColumnWidth) {
            columnDef.width = firstColumnWidth; // Set width for the first column
        } else if (remainingColumns > 0) {
            columnDef.width = otherColumnWidth; // Distribute width across remaining columns
        }

        return columnDef;
    });

    console.log("Final Columns with Calculated Widths:", finalColumns);

    // Apply row height and text size styles
    if (rowHeight || textSize) {
        const style = document.createElement("style");
        style.textContent = `
            [data-acc-text='${containerName}'] .tabulator-row {
                height: ${rowHeight || "auto"}px; /* Apply row height */
                border-top: 2px solid #aaa; /* Add a top border to rows */
            }
            [data-acc-text='${containerName}'] .tabulator-cell {
                font-size: ${textSize || "inherit"}px; /* Apply text size */
            }
            [data-acc-text='${containerName}'] .tabulator-header .tabulator-col {
                font-size: ${textSize || "inherit"}px; /* Apply header text size */
            }
            [data-acc-text='${containerName}'] .tabulator-header {
                border-bottom: none !important; /* Remove bottom border of the header */
            }
        `;
        document.head.appendChild(style);
    }

    // Process dataOrUrl
    if (typeof dataOrUrl === "string" && dataOrUrl.endsWith(".json")) {
        fetch(dataOrUrl)
            .then((response) => response.json())
            .then((jsonData) => {
                console.log("Raw JSON Data:", jsonData);

                const tableOptions = {
                    layout: "fitColumns",
                    data: jsonData,
                    columns: finalColumns,
                };

                const table = new Tabulator(container, tableOptions);
                container._tabulatorTable = table;
            })
            .catch((error) => console.error("Error fetching JSON file:", error));
    } else if (Array.isArray(dataOrUrl)) {
        console.log("Raw DataOrUrl Array:", dataOrUrl);

        const tableOptions = {
            layout: "fitColumns",
            data: dataOrUrl,
            columns: finalColumns,
        };

        const table = new Tabulator(container, tableOptions);
        container._tabulatorTable = table;
    } else {
        console.error("Invalid dataOrUrl parameter. Must be a JSON array or a URL to a .json file.");
    }

    //if (!window._tabulatorTables) window._tabulatorTables = {};
        //window._tabulatorTables[containerID] = table;

}

function initDynamicFormattedTableWithRem(containerName, dataOrUrl, ColumnNames, FormatArray, columnHeaders = null, firstColumnWidth = null) {
    const selector = `[data-acc-text='${containerName}']`;
    const container = document.querySelector(selector);
    if (!container) {
        console.error(`Container with accessibility name '${containerName}' not found.`);
        return;
    }

    if (container._tabulatorTable) {
        container._tabulatorTable.destroy();
        container._tabulatorTable = null;
    }

    container.innerHTML = "";

    // Ensure ColumnNames and FormatArray are arrays of equal length
    if (!Array.isArray(ColumnNames) || !Array.isArray(FormatArray) || ColumnNames.length !== FormatArray.length) {
        console.error("ColumnNames and FormatArray must be arrays of the same length.");
        return;
    }

    // Create a container div for Tabulator
    const tableContainer = document.createElement("div");
    tableContainer.style.width = "100%";
    tableContainer.style.height = "100%";
    tableContainer.style.fontSize = "1rem"; // Initial rem-based font size
    container.appendChild(tableContainer);

    // Dynamically create column definitions
    // Dynamically create column definitions
let finalColumns = ColumnNames.map((colName, idx) => {
    const formatType = FormatArray[idx];
    const formatterFn = formatFunctions[formatType] || formatFunctions.Text;

    const columnDef = {
        title: columnHeaders ? columnHeaders[idx] : colName,
        field: colName,
        formatter: formatterFn,
        headerSort: false,
    };

    // Support both legacy single-number width and new array of widths
    if (typeof firstColumnWidth === "number" && idx === 0) {
        columnDef.width = firstColumnWidth;
    } else if (Array.isArray(firstColumnWidth) && firstColumnWidth[idx] !== undefined) {
        columnDef.width = firstColumnWidth[idx];
    }

    return columnDef;
});


    console.log("Final Columns with Calculated Widths:", finalColumns);

    // Create style tag for Tabulator + rem styling
    const style = document.createElement("style");
    style.textContent = `
        [data-acc-text='${containerName}'] .tabulator {
            font-size: 1rem; /* Base font size */
        }

        [data-acc-text='${containerName}'] .tabulator .tabulator-row {
            height: auto; /* Adjust row height automatically */
            border-top: 2px solid #aaa; /* Add a top border to rows */
        }

        [data-acc-text='${containerName}'] .tabulator .tabulator-cell {
            font-size: inherit; /* Inherit font size from container */
        }

        [data-acc-text='${containerName}'] .tabulator .tabulator-header .tabulator-col {
            font-size: inherit; /* Inherit font size from container */
        }

        [data-acc-text='${containerName}'] .tabulator .tabulator-header {
            border-bottom: none !important; /* Remove bottom border of the header */
        }
    `;
    document.head.appendChild(style);

    // Scale font-size based on container width (dynamic rem scaling)
    function scaleRem() {
        const w = container.offsetWidth;
        const remBase = Math.max(12, Math.min(20, w / 50)); // Scale font size between 12px and 20px
        tableContainer.style.fontSize = remBase + "px";
    }

    scaleRem();
    window.addEventListener("resize", () => {
        scaleRem();
        if (container._tabulatorTable) container._tabulatorTable.redraw(true);
    });

    // Process dataOrUrl
    if (typeof dataOrUrl === "string" && dataOrUrl.endsWith(".json")) {
        fetch(dataOrUrl)
            .then((response) => response.json())
            .then((jsonData) => {
                console.log("Raw JSON Data:", jsonData);

                const tableOptions = {
                    layout: "fitColumns",
                    data: jsonData,
                    columns: finalColumns,
                };

                const table = new Tabulator(tableContainer, tableOptions);
                container._tabulatorTable = table;
            })
            .catch((error) => console.error("Error fetching JSON file:", error));
    } else if (Array.isArray(dataOrUrl)) {
        console.log("Raw DataOrUrl Array:", dataOrUrl);

        const tableOptions = {
            layout: "fitColumns",
            data: dataOrUrl,
            columns: finalColumns,
        };

        const table = new Tabulator(tableContainer, tableOptions);
        container._tabulatorTable = table;
    } else {
        console.error("Invalid dataOrUrl parameter. Must be a JSON array or a URL to a .json file.");
    }
}

function initResponsiveTable(containerName, dataOrUrl, ColumnNames, FormatArray, columnHeaders = null, firstColumnWidth = null) {
    const selector = `[data-acc-text='${containerName}']`;
    const container = document.querySelector(selector);
    if (!container) {
        console.error(`Container with accessibility name '${containerName}' not found.`);
        return;
    }

    if (container._tabulatorTable) {
        container._tabulatorTable.destroy();
        container._tabulatorTable = null;
    }

    container.innerHTML = "";

    // Ensure ColumnNames and FormatArray are arrays of equal length
    if (!Array.isArray(ColumnNames) || !Array.isArray(FormatArray) || ColumnNames.length !== FormatArray.length) {
        console.error("ColumnNames and FormatArray must be arrays of the same length.");
        return;
    }

    // Create a container div for Tabulator
    const tableContainer = document.createElement("div");
    tableContainer.style.width = "100%";
    tableContainer.style.height = "100%";
    tableContainer.style.fontSize = "1rem"; // Initial rem-based font size
    container.appendChild(tableContainer);

    // Dynamically create column definitions
    let finalColumns = ColumnNames.map((colName, idx) => {
        const formatType = FormatArray[idx];
        const formatterFn = formatFunctions[formatType] || formatFunctions.Text; // Default to 'Text' if format is not found

        const columnDef = {
            title: columnHeaders ? columnHeaders[idx] : colName, // Use custom headers if provided
            field: colName,
            formatter: formatterFn, // Apply the formatter
            headerSort: false, // Disable sorting by default
        };

        // Set column width
        if (idx === 0 && firstColumnWidth) {
            columnDef.width = firstColumnWidth; // Set width for the first column
        }

        return columnDef;
    });

    console.log("Final Columns with Calculated Widths:", finalColumns);

    // Create style tag for Tabulator + rem styling
    const style = document.createElement("style");
    style.textContent = `
        [data-acc-text='${containerName}'] .tabulator {
            font-size: 1rem; /* Base font size */
        }

        [data-acc-text='${containerName}'] .tabulator .tabulator-row {
            height: auto; /* Adjust row height automatically */
            border-top: 2px solid #aaa; /* Add a top border to rows */
        }

        [data-acc-text='${containerName}'] .tabulator .tabulator-cell {
            font-size: inherit; /* Inherit font size from container */
        }

        [data-acc-text='${containerName}'] .tabulator .tabulator-header .tabulator-col {
            font-size: inherit; /* Inherit font size from container */
        }

        [data-acc-text='${containerName}'] .tabulator .tabulator-header {
            border-bottom: none !important; /* Remove bottom border of the header */
        }
    `;
    document.head.appendChild(style);

    // Scale font-size and row height based on container dimensions
    function scaleResponsive() {
        const w = container.offsetWidth;
        const h = container.offsetHeight;

        // Dynamically calculate font size and row height
        const remBase = Math.max(12, Math.min(20, w / 50)); // Scale font size between 12px and 20px
        tableContainer.style.fontSize = remBase + "px";

        // Optional: Adjust row height based on the container's height
        const rowHeight = Math.max(30, Math.min(50, h / 15)); // Ensure row height is between 30px and 50px
        style.textContent += `
            [data-acc-text='${containerName}'] .tabulator .tabulator-row {
                height: ${rowHeight}px;
            }
        `;
    }

    scaleResponsive();
    window.addEventListener("resize", () => {
        scaleResponsive();
        if (container._tabulatorTable) container._tabulatorTable.redraw(true);
    });

    // Process dataOrUrl
    if (typeof dataOrUrl === "string" && dataOrUrl.endsWith(".json")) {
        fetch(dataOrUrl)
            .then((response) => response.json())
            .then((jsonData) => {
                console.log("Raw JSON Data:", jsonData);

                const tableOptions = {
                    layout: "fitColumns",
                    data: jsonData,
                    columns: finalColumns,
                };

                const table = new Tabulator(tableContainer, tableOptions);
                container._tabulatorTable = table;
            })
            .catch((error) => console.error("Error fetching JSON file:", error));
    } else if (Array.isArray(dataOrUrl)) {
        console.log("Raw DataOrUrl Array:", dataOrUrl);

        const tableOptions = {
            layout: "fitColumns",
            data: dataOrUrl,
            columns: finalColumns,
        };

        const table = new Tabulator(tableContainer, tableOptions);
        container._tabulatorTable = table;
    } else {
        console.error("Invalid dataOrUrl parameter. Must be a JSON array or a URL to a .json file.");
    }
}

function updateTabulatorCell(containerName, rowIndex, field, newValue) {
   const containerSelector = `[data-acc-text='${containerName}']`;
   const table = Tabulator.findTable(containerSelector)[0];
  if (!table) {
    console.error("Tabulator table not found in", containerSelector);
    return;
  }

  const rowComponent = table.getRows()[rowIndex];
  if (!rowComponent) {
    console.warn("Row not found at index:", rowIndex);
    return;
  }

  rowComponent.update({ [field]: newValue });
}

function initRemTable(...args) {
    let config;

    if (args.length === 1 && typeof args[0] === 'object' && !Array.isArray(args[0])) {
        config = args[0];
    } else {
        const [
            containerName,
            dataOrUrl,
            ColumnNames,
            FormatArray,
            hdrs = null,
            colWidthVector = null,
            styleVector = null,
            justifyVector = null
        ] = args;

        config = {
            containerName,
            dataOrUrl,
            ColumnNames,
            FormatArray,
            hdrs,
            colWidthVector,
            styleVector,
            justifyVector
        };
    }

    const {
        containerName,
        dataOrUrl,
        ColumnNames,
        FormatArray,
        hdrs = null,
        colWidthVector = null,
        styleVector = null,
        justifyVector = null
    } = config;
    const selector = `[data-acc-text='${containerName}']`;
    const container = document.querySelector(selector);
    if (!container) {
        console.error(`Container with accessibility name '${containerName}' not found.`);
        return;
    }

    if (container._tabulatorTable) {
        container._tabulatorTable.destroy();
        container._tabulatorTable = null;
    }

    container.innerHTML = "";

    if (!Array.isArray(ColumnNames) || !Array.isArray(FormatArray) || ColumnNames.length !== FormatArray.length) {
        console.error("ColumnNames and FormatArray must be arrays of the same length.");
        return;
    }

    const tableContainer = document.createElement("div");
    tableContainer.style.width = "100%";
    tableContainer.style.height = "100%";
    tableContainer.style.fontSize = "1rem";
    container.appendChild(tableContainer);

    const alignMap = { L: "left", C: "center", R: "right" };

    const finalColumns = ColumnNames.map((colName, idx) => {
    const formatType = FormatArray[idx];
    const formatterFn = formatFunctions[formatType] || formatFunctions.Text;

    const columnDef = {
        title: hdrs ? hdrs[idx] : colName,
        field: colName,
        formatter: formatterFn,
        headerSort: false,
    };

    if (justifyVector && justifyVector[idx]) {
        const alignment = alignMap[justifyVector[idx]] || "left";
        columnDef.hozAlign = alignment;

        // Force header text-align via titleFormatter
        const rawTitle = columnDef.title;
        columnDef.titleFormatter = () => {
            return `<div style="text-align: ${alignment}; width: 100%;">${rawTitle}</div>`;
        };
    }

    if (typeof colWidthVector === "number" && idx === 0) {
        columnDef.width = colWidthVector;
    } else if (Array.isArray(colWidthVector) && colWidthVector[idx] !== undefined) {
        columnDef.width = colWidthVector[idx];
    }

    return columnDef;
});


    console.log("Final Columns with Calculated Widths:", finalColumns);

    const style = document.createElement("style");
    style.textContent = `
        [data-acc-text='${containerName}'] .tabulator {
            font-size: 1rem;
        }

        [data-acc-text='${containerName}'] .tabulator .tabulator-row {
            height: auto;
            border-top: 2px solid #aaa;
        }

        [data-acc-text='${containerName}'] .tabulator .tabulator-cell {
            font-size: inherit;
        }

        [data-acc-text='${containerName}'] .tabulator .tabulator-header .tabulator-col {
            font-size: inherit;
        }

        [data-acc-text='${containerName}'] .tabulator .tabulator-header {
            border-bottom: none !important;
        }

        /* Header alignment styles */
        [data-acc-text='${containerName}'] .tabulator .tabulator-col.align-left .tabulator-col-title {
            text-align: left;
        }

        [data-acc-text='${containerName}'] .tabulator .tabulator-col.align-center .tabulator-col-title {
            text-align: center;
        }

        [data-acc-text='${containerName}'] .tabulator .tabulator-col.align-right .tabulator-col-title {
            text-align: right;
        }
    `;
    document.head.appendChild(style);

    function scaleRem(totalRowCount) {
        const containerHeight = container.offsetHeight;
        const computedStyle = getComputedStyle(container);
        const paddingTop = parseFloat(computedStyle.paddingTop) || 0;
        const paddingBottom = parseFloat(computedStyle.paddingBottom) || 0;
        const borderTop = parseFloat(computedStyle.borderTopWidth) || 0;
        const borderBottom = parseFloat(computedStyle.borderBottomWidth) || 0;
        const usableHeight = containerHeight - (paddingTop + paddingBottom + borderTop + borderBottom);

        const rowHeight = usableHeight / totalRowCount;
        const scalingFactor = 2;
        const remBase = Math.max(styleVector[1], Math.min(styleVector[0], rowHeight / scalingFactor));

        tableContainer.style.fontSize = `${remBase}px`;

        console.log(`Container Height: ${containerHeight}, Usable Height: ${usableHeight}, Total Rows: ${totalRowCount}, Row Height: ${rowHeight}, Rem Base: ${remBase}`);
    }

    let totalRowCount = 0;
    window.addEventListener("resize", () => {
        if (totalRowCount > 0) {
            scaleRem(totalRowCount);
            if (container._tabulatorTable) container._tabulatorTable.redraw(true);
        }
    });

    fetch(dataOrUrl)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`Failed to fetch data from ${dataOrUrl}: ${response.statusText}`);
            }
            return response.json();
        })
        .then((jsonData) => {
            console.log("Raw JSON Data:", jsonData);
            totalRowCount = jsonData.length + 1;

            const tableOptions = {
                layout: "fitColumns",
                data: jsonData,
                columns: finalColumns,
            };

            const table = new Tabulator(tableContainer, tableOptions);
            container._tabulatorTable = table;

            scaleRem(totalRowCount);
        })
        .catch((error) => console.error("Error fetching JSON file:", error));
}

function initDynamicFormattedTableWithFontSize(
    containerName,
    dataOrUrl,
    ColumnNames,
    FormatArray,
    columnHeaders = null,
    firstColumnWidth = null,
    fontSizePx = 12 // new parameter: force a specific font size
) {
    const selector = `[data-acc-text='${containerName}']`;
    const container = document.querySelector(selector);
    if (!container) {
        console.error(`Container with accessibility name '${containerName}' not found.`);
        return;
    }

    if (container._tabulatorTable) {
        container._tabulatorTable.destroy();
        container._tabulatorTable = null;
    }

    container.innerHTML = "";

    // Ensure ColumnNames and FormatArray are arrays of equal length
    if (!Array.isArray(ColumnNames) || !Array.isArray(FormatArray) || ColumnNames.length !== FormatArray.length) {
        console.error("ColumnNames and FormatArray must be arrays of the same length.");
        return;
    }

    // Create a container div for Tabulator
    const tableContainer = document.createElement("div");
    tableContainer.style.width = "100%";
    tableContainer.style.height = "100%";
    container.appendChild(tableContainer);

    // Dynamically create column definitions
    let finalColumns = ColumnNames.map((colName, idx) => {
        const formatType = FormatArray[idx];
        const formatterFn = formatFunctions[formatType] || formatFunctions.Text;

        const columnDef = {
            title: columnHeaders ? columnHeaders[idx] : colName,
            field: colName,
            formatter: formatterFn,
            headerSort: false,
        };

        if (typeof firstColumnWidth === "number" && idx === 0) {
            columnDef.width = firstColumnWidth;
        } else if (Array.isArray(firstColumnWidth) && firstColumnWidth[idx] !== undefined) {
            columnDef.width = firstColumnWidth[idx];
        }

        return columnDef;
    });

    console.log("Final Columns with Calculated Widths:", finalColumns);

    // Create style tag for Tabulator, force font size everywhere (rows + headers)
    const style = document.createElement("style");
    style.textContent = `
        [data-acc-text='${containerName}'] .tabulator {
            font-size: ${fontSizePx}px !important;
        }

        [data-acc-text='${containerName}'] .tabulator .tabulator-row {
            height: auto;
            border-top: 2px solid #aaa;
        }

        [data-acc-text='${containerName}'] .tabulator .tabulator-cell {
            font-size: ${fontSizePx}px !important;
        }

        [data-acc-text='${containerName}'] .tabulator .tabulator-header .tabulator-col {
            font-size: ${fontSizePx}px !important; /* force header font size */
        }

        [data-acc-text='${containerName}'] .tabulator .tabulator-header {
            border-bottom: none !important;
        }
    `;
    document.head.appendChild(style);

    // Process dataOrUrl
    if (typeof dataOrUrl === "string" && dataOrUrl.endsWith(".json")) {
        fetch(dataOrUrl)
            .then((response) => response.json())
            .then((jsonData) => {
                console.log("Raw JSON Data:", jsonData);

                const tableOptions = {
                    layout: "fitColumns",
                    data: jsonData,
                    columns: finalColumns,
                };

                const table = new Tabulator(tableContainer, tableOptions);
                container._tabulatorTable = table;
            })
            .catch((error) => console.error("Error fetching JSON file:", error));
    } else if (Array.isArray(dataOrUrl)) {
        console.log("Raw DataOrUrl Array:", dataOrUrl);

        const tableOptions = {
            layout: "fitColumns",
            data: dataOrUrl,
            columns: finalColumns,
        };

        const table = new Tabulator(tableContainer, tableOptions);
        container._tabulatorTable = table;
    } else {
        console.error("Invalid dataOrUrl parameter. Must be a JSON array or a URL to a .json file.");
    }
}


/* =======================================================================
   Storyline DOM-Safe Replay Fix — single chart/table per shape (global)
   Paste at END of globalAssets.js. No slide changes needed.
   ======================================================================= */
(function SL_ReplayFix(){
  if (window.__DISABLE_SL_REPLAYFIX__) return;
  if (window.__SL_REPLAY_FIX_PATCHED__) return;
  window.__SL_REPLAY_FIX_PATCHED__ = true;

  // ---- helpers ----------------------------------------------------------
  function findShapeContainer(el){
    let cur = el;
    for (let i=0; i<12 && cur; i++){
      if (cur.nodeType===1 && cur.hasAttribute?.('data-acc-text')) return cur;
      cur = cur.parentElement;
    }
    return null;
  }

  function destroyChartOnCanvas(canvas){
    try {
      const inst = window.Chart?.getChart?.(canvas);
      if (inst?.destroy) inst.destroy();
    } catch(e){}
  }

  function removeCanvasAndEmptyWrapper(canvas){
    try {
      const p = canvas.parentElement;
      destroyChartOnCanvas(canvas);
      canvas.remove();
      if (p && p.childElementCount === 0) {
        // clean up common wrappers your slides add
        const cls = (p.classList || {});
        if (cls.contains?.('chart-view') || cls.contains?.('slife-wrap') || p.tagName === 'DIV') {
          p.remove();
        }
      }
    } catch(e){}
  }

  function purgeOldCanvasesInShape(shape){
    // Remove ALL existing canvases in this shape (we call this BEFORE adding the new one)
    const canvases = shape.querySelectorAll('canvas');
    canvases.forEach(removeCanvasAndEmptyWrapper);
  }

  function purgeOldTabulatorsInShape(shape){
    // Destroy/remove any existing Tabulator roots inside the same shape
    const roots = shape.querySelectorAll('.tabulator');
    roots.forEach(root => {
      try { root.parentElement?._tabulator?.destroy?.(); } catch(e){}
      try { root.remove(); } catch(e){}
    });
  }

  function nodeContainsCanvas(node){
    try {
      if (!node) return false;
      if (node.nodeType === 1 && node.tagName === 'CANVAS') return true;
      if (typeof node.querySelector === 'function') return !!node.querySelector('canvas');
      return false;
    } catch(e){ return false; }
  }

  function nodeContainsTabulator(node){
    try {
      if (!node) return false;
      if (node.nodeType === 1 && node.classList?.contains('tabulator')) return true;
      if (typeof node.querySelector === 'function') return !!node.querySelector('.tabulator');
      return false;
    } catch(e){ return false; }
  }

  // ---- patch DOM insertion methods (append/insert/replace) --------------
  const _appendChild  = Element.prototype.appendChild;
  const _insertBefore = Element.prototype.insertBefore;
  const _replaceChild = Element.prototype.replaceChild;

  function beforeInsert(container, node){
    // We only act when the node being inserted carries a canvas or a Tabulator root.
    const shape = findShapeContainer(container);
    if (!shape) return;

    let needsCanvasPurge = nodeContainsCanvas(node);
    let needsTabPurge    = nodeContainsTabulator(node);

    if (needsCanvasPurge) purgeOldCanvasesInShape(shape);
    if (needsTabPurge)    purgeOldTabulatorsInShape(shape);
  }

  Element.prototype.appendChild = function(child){
    try { beforeInsert(this, child); } catch(e){}
    return _appendChild.call(this, child);
  };

  Element.prototype.insertBefore = function(newNode, refNode){
    try { beforeInsert(this, newNode); } catch(e){}
    return _insertBefore.call(this, newNode, refNode);
  };

  Element.prototype.replaceChild = function(newChild, oldChild){
    try { beforeInsert(this, newChild); } catch(e){}
    return _replaceChild.call(this, newChild, oldChild);
  };

  // ---- Chart.js safe defaults (optional, harmless if Chart not loaded yet)
  (function waitForChart(attempts){
    if (window.Chart?.version) {
      try {
        Chart.defaults.maintainAspectRatio = false;
        if (Chart.defaults.animation && typeof Chart.defaults.animation === 'object') {
          Chart.defaults.animation.duration = 1200;
        }
        // If you ever see blurriness under player scaling, you can also set:
        // Chart.defaults.devicePixelRatio = 1;
      } catch(e){}
      return;
    }
    if (attempts <= 0) return;
    setTimeout(() => waitForChart(attempts - 1), 50);
  })(200);
})();


(function (global) {
  function getTableFromShape(rectId) {
    const container = document.querySelector(`[data-acc-text='${rectId}']`);
    return container ? container._tabulatorTable : null;
  }

  // Update a single cell by row index
  function updateCellByIndex(rectId, rowIndex, columnField, newValue) {
    const table = getTableFromShape(rectId);
    if (!table) return;

    const rows = table.getRows();
    const row = rows[rowIndex];
    if (row) {
      row.update({ [columnField]: newValue });
    }
  }

  // Expose globally
  global.updateCellByIndex = updateCellByIndex;
})(window);
