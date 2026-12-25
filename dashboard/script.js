
/* ==========================================
   ZIPPTO NIGHT OWL - INTERACTIVE DASHBOARD
========================================== */

let dashboardData = [];
let customerKpiData = [];
let filteredData = [];

const assignedUsers = {
    control: 20902,
    free_delivery: 21098
};

const NIGHT_STORE_COST_PER_CITY = 515200;

const REFUND_RATES = {
    Day: 1.81,
    Night: 2.72
};

const commonLayout = {
    paper_bgcolor: "rgba(0,0,0,0)",
    plot_bgcolor: "rgba(0,0,0,0)",
    font: {
        family: "DM Sans, sans-serif",
        color: "#aab9cf",
        size: 11
    },
    margin: { t: 35, r: 25, b: 55, l: 60 },
    xaxis: {
        gridcolor: "#23324a",
        zerolinecolor: "#23324a"
    },
    yaxis: {
        gridcolor: "#23324a",
        zerolinecolor: "#23324a"
    },
    legend: {
        orientation: "h",
        y: -0.25
    }
};

const config = {
    responsive: true,
    displayModeBar: false
};


// ==========================================
// CSV PARSER
// ==========================================

function parseCSV(text) {
    const lines = text.trim().split(/\r?\n/);

    function parseLine(line) {
        const values = [];
        let current = "";
        let insideQuotes = false;

        for (let i = 0; i < line.length; i++) {
            const char = line[i];

            if (char === '"') {
                if (insideQuotes && line[i + 1] === '"') {
                    current += '"';
                    i++;
                } else {
                    insideQuotes = !insideQuotes;
                }
            } else if (char === "," && !insideQuotes) {
                values.push(current.trim());
                current = "";
            } else {
                current += char;
            }
        }

        values.push(current.trim());
        return values;
    }

    const headers = parseLine(lines[0]);

    return lines.slice(1)
        .filter(line => line.trim() !== "")
        .map(line => {
            const values = parseLine(line);

            return Object.fromEntries(
                headers.map((header, index) => [
                    header.trim(),
                    values[index] ?? ""
                ])
            );
        });
}


// ==========================================
// DATA HELPERS
// ==========================================

function sumBy(rows, field) {
    return rows.reduce(
        (total, row) => total + Number(row[field] || 0),
        0
    );
}

function getNightRows(rows) {
    return rows.filter(
        row => row.hour_band === "Night (00-03)"
    );
}

function getDayRows(rows) {
    return rows.filter(
        row => row.hour_band === "Day (06-21)"
    );
}


// ==========================================
// CUSTOMER KPI UPDATE
// ==========================================

function updateCustomerKPIs() {

    const city = document.getElementById("cityFilter").value;
    const hour = document.getElementById("hourFilter").value;
    const week = document.getElementById("weekFilter").value;
    const experiment = document.getElementById("experimentFilter").value;

    // Convert dashboard filter values into the
    // corresponding customer CSV values.

    const selectedCity =
        city === "All" ? "All Cities" : city;

    const hourBandMap = {
    "All": "All Hour Bands",
    "Night (00-03)": "Night",
    "Early morning (04-05)": "Early morning",
    "Day (06-21)": "Day",
    "Late night (22-23)": "Late night"
};

const selectedHour = hourBandMap[hour];

    const selectedWeek =
        week === "All" ? "All Weeks" : week;

    const selectedExperiment =
        experiment === "All" ? "All Groups" : experiment;

    // Find the exact pre-calculated filter combination.

    const matchingRow = customerKpiData.find(row =>
        row.city === selectedCity &&
        row.hour_band === selectedHour &&
        row.week === selectedWeek &&
        row.experiment_group === selectedExperiment
    );

    const activeElement =
        document.getElementById("activeCustomersKPI");

    const repeatElement =
        document.getElementById("repeatRateKPI");

    if (!matchingRow) {
        activeElement.textContent = "N/A";
        repeatElement.textContent = "N/A";

        console.warn(
            "No matching customer KPI row found:",
            selectedCity,
            selectedHour,
            selectedWeek,
            selectedExperiment
        );

        return;
    }

    const activeCustomers =
        Number(matchingRow.active_customers);

    const repeatRate =
        Number(matchingRow.repeat_rate) * 100;

    activeElement.textContent =
        activeCustomers.toLocaleString("en-IN");

    repeatElement.textContent =
        repeatRate.toFixed(2) + "%";
}


// ==========================================
// MAIN KPI CARDS
// ==========================================

function updateKPIs(data) {

    const totalOrders = sumBy(data, "orders");

    const nightRows = getNightRows(data);
    const nightOrders = sumBy(nightRows, "orders");
    const nightGMV = sumBy(nightRows, "gmv");

    const nightShare = totalOrders
        ? (nightOrders / totalOrders) * 100
        : 0;

    const nightAOV = nightOrders
        ? nightGMV / nightOrders
        : 0;

    const nightContribution = sumBy(
        nightRows,
        "contribution_before_store_cost"
    );

    const cityFilter = document.getElementById("cityFilter").value;
    const weekFilter = document.getElementById("weekFilter").value;
    const experimentFilter = document.getElementById("experimentFilter").value;
    const hourFilter = document.getElementById("hourFilter").value;

    const includeStoreCost =
        weekFilter === "All" &&
        experimentFilter === "All" &&
        (hourFilter === "All" || hourFilter === "Night (00-03)");

    let storeCost = 0;

    if (includeStoreCost) {
        storeCost = cityFilter === "All"
            ? NIGHT_STORE_COST_PER_CITY * 4
            : NIGHT_STORE_COST_PER_CITY;
    }

    const contributionPerOrder = nightOrders
        ? (nightContribution - storeCost) / nightOrders
        : 0;

    document.getElementById("totalOrdersKPI").textContent =
        totalOrders.toLocaleString("en-IN");

    document.getElementById("nightShareKPI").textContent =
        nightShare.toFixed(2) + "%";

    document.getElementById("nightAovKPI").textContent =
        "₹" + nightAOV.toFixed(2);

    const contributionElement =
        document.getElementById("nightContributionKPI");

    contributionElement.textContent =
        (contributionPerOrder < 0 ? "−" : "") +
        "₹" + Math.abs(contributionPerOrder).toFixed(2);

    contributionElement.classList.toggle(
        "negative",
        contributionPerOrder < 0
    );

    contributionElement.classList.toggle(
        "positive",
        contributionPerOrder >= 0
    );

    // Update the customer KPI cards as well.
    updateCustomerKPIs();
}


// ==========================================
// FILTER SETUP
// ==========================================

function populateWeekFilter() {
    const weekFilter = document.getElementById("weekFilter");

    if (!weekFilter) return;

    const weeks = [...new Set(
        dashboardData.map(row => row.week)
    )].sort();

    weekFilter.innerHTML =
        '<option value="All">All Weeks</option>';

    weeks.forEach(week => {
        const option = document.createElement("option");
        option.value = week;
        option.textContent = week;
        weekFilter.appendChild(option);
    });
}


function applyFilters() {

    const city = document.getElementById("cityFilter").value;
    const hour = document.getElementById("hourFilter").value;
    const week = document.getElementById("weekFilter").value;
    const experiment = document.getElementById("experimentFilter").value;

    filteredData = dashboardData.filter(row => {
        return (
            (city === "All" || row.city_clean === city) &&
            (hour === "All" || row.hour_band === hour) &&
            (week === "All" || row.week === week) &&
            (experiment === "All" || row.experiment_group === experiment)
        );
    });

    updateKPIs(filteredData);

    renderDashboardCharts(filteredData);
}


function setupFilters() {

    ["cityFilter", "hourFilter", "weekFilter", "experimentFilter"]
        .forEach(id => {

            const element = document.getElementById(id);

            if (element) {
                element.addEventListener("change", applyFilters);
            }
        });
}


// ==========================================
// CHART RENDERING
// ==========================================

function renderDashboardCharts(data) {

    if (!data || data.length === 0) {

        console.warn("No data available for selected filters.");

        [
            "aovChart",
            "ontimeChart",
            "refundChart",
            "ordersChart",
            "cityChart",
            "experimentChart"
        ].forEach(id => {

            Plotly.purge(id);

            document.getElementById(id).innerHTML =
                "<p style='text-align:center;padding:40px;color:#aab9cf'>No data available for these filters.</p>";
        });

        return;
    }

    const bands = [
        "Day (06-21)",
        "Night (00-03)"
    ];


    // --------------------------------------
    // 1. AVERAGE ORDER VALUE
    // --------------------------------------

    const aovValues = bands.map(band => {

        const rows = data.filter(
            row => row.hour_band === band
        );

        const orders = sumBy(rows, "orders");
        const gmv = sumBy(rows, "gmv");

        return orders ? gmv / orders : 0;
    });

    Plotly.react("aovChart", [{
        x: ["Day", "Night"],
        y: aovValues,
        type: "bar",
        marker: {
            color: ["#438cf5", "#43d9d0"]
        },
        text: aovValues.map(v => "₹" + v.toFixed(2)),
        textposition: "outside",
        hovertemplate:
            "%{x}<br>AOV: ₹%{y:.2f}<extra></extra>"
    }], {
        ...commonLayout,
        showlegend: false,
        yaxis: {
            ...commonLayout.yaxis,
            title: "AOV (₹)",
            rangemode: "tozero"
        }
    }, config);


    // --------------------------------------
    // 2. ON-TIME DELIVERY
    // --------------------------------------

    const ontimeValues = bands.map(band => {

        const rows = data.filter(
            row => row.hour_band === band
        );

        const orders = sumBy(rows, "orders");
        const onTime = sumBy(rows, "on_time_orders");

        return orders ? (onTime / orders) * 100 : 0;
    });

    Plotly.react("ontimeChart", [{
        x: ["Day", "Night"],
        y: ontimeValues,
        type: "bar",
        marker: {
            color: ["#438cf5", "#43d9d0"]
        },
        text: ontimeValues.map(v => v.toFixed(2) + "%"),
        textposition: "outside",
        hovertemplate:
            "%{x}<br>On-time: %{y:.2f}%<extra></extra>"
    }], {
        ...commonLayout,
        showlegend: false,
        yaxis: {
            ...commonLayout.yaxis,
            title: "On-time (%)",
            range: [0, 100]
        }
    }, config);


    // --------------------------------------
    // 3. REFUND RATE
    // --------------------------------------

    Plotly.react("refundChart", [{
        x: ["Day", "Night"],
        y: [
            REFUND_RATES.Day,
            REFUND_RATES.Night
        ],
        type: "bar",
        marker: {
            color: ["#438cf5", "#ff7185"]
        },
        text: ["1.81%", "2.72%"],
        textposition: "outside",
        hovertemplate:
            "%{x}<br>Refund rate: %{y:.2f}%<extra></extra>"
    }], {
        ...commonLayout,
        showlegend: false,
        yaxis: {
            ...commonLayout.yaxis,
            title: "Refund rate (%)"
        }
    }, config);


    // --------------------------------------
    // 4. ORDER DISTRIBUTION
    // --------------------------------------

    const dayOrders = sumBy(getDayRows(data), "orders");
    const nightOrders = sumBy(getNightRows(data), "orders");
    const totalOrders = dayOrders + nightOrders;

    Plotly.react("ordersChart", [{
        labels: ["Day", "Night"],
        values: [dayOrders, nightOrders],
        type: "pie",
        hole: 0.68,
        marker: {
            colors: ["#438cf5", "#43d9d0"]
        },
        textinfo: "percent",
        hovertemplate:
            "%{label}<br>%{value:,} orders<br>%{percent}<extra></extra>"
    }], {
        ...commonLayout,
        showlegend: true,
        annotations: [{
            text: totalOrders.toLocaleString("en-IN") + "<br>Orders",
            showarrow: false,
            font: {
                size: 16,
                color: "#f1f5fc"
            }
        }]
    }, config);


    // --------------------------------------
    // 5. CITY-WISE NIGHT CONTRIBUTION
    // --------------------------------------

    const nightRows = getNightRows(data);

    const cityNames = [
        "Hyderabad",
        "Gurugram",
        "Mumbai",
        "Bengaluru"
    ];

    const cityMargins = cityNames.map(city => {

        const rows = nightRows.filter(
            row => row.city_clean === city
        );

        const orders = sumBy(rows, "orders");

        const contribution = sumBy(
            rows,
            "contribution_before_store_cost"
        );

        const allWeeks =
            document.getElementById("weekFilter").value === "All";

        const allGroups =
            document.getElementById("experimentFilter").value === "All";

        const storeCost =
            allWeeks && allGroups
                ? NIGHT_STORE_COST_PER_CITY
                : 0;

        return orders
            ? (contribution - storeCost) / orders
            : 0;
    });

    Plotly.react("cityChart", [{
        x: cityNames,
        y: cityMargins,
        type: "bar",
        marker: {
            color: cityMargins.map(v =>
                v < -30 ? "#ff7185" :
                v < 0 ? "#e6a45e" :
                "#43d9d0"
            )
        },
        text: cityMargins.map(v => "₹" + v.toFixed(2)),
        textposition: "outside",
        hovertemplate:
            "%{x}<br>Contribution per order: ₹%{y:.2f}<extra></extra>"
    }], {
        ...commonLayout,
        showlegend: false,
        yaxis: {
            ...commonLayout.yaxis,
            title: "Contribution per order (₹)",
            zeroline: true
        }
    }, config);


    // --------------------------------------
    // 6. EXPERIMENT
    // --------------------------------------

    const groups = ["control", "free_delivery"];

    const experimentValues = groups.map(group => {

        const rows = nightRows.filter(
            row => row.experiment_group === group
        );

        const orders = sumBy(rows, "orders");

        const noCityFilter =
            document.getElementById("cityFilter").value === "All";

        const noWeekFilter =
            document.getElementById("weekFilter").value === "All";

        const noHourFilter =
            document.getElementById("hourFilter").value === "All";

        const noGroupFilter =
            document.getElementById("experimentFilter").value === "All";

        if (
            noCityFilter &&
            noWeekFilter &&
            noHourFilter &&
            noGroupFilter
        ) {
            return orders / assignedUsers[group];
        }

        return orders;
    });

    const fullSelection =
        document.getElementById("cityFilter").value === "All" &&
        document.getElementById("weekFilter").value === "All" &&
        document.getElementById("hourFilter").value === "All" &&
        document.getElementById("experimentFilter").value === "All";

    Plotly.react("experimentChart", [{
        x: ["Control", "Free Delivery"],
        y: experimentValues,
        type: "bar",
        marker: {
            color: ["#438cf5", "#43d9d0"]
        },
        text: experimentValues.map(v =>
            fullSelection
                ? v.toFixed(4)
                : v.toLocaleString("en-IN")
        ),
        textposition: "outside",
        hovertemplate: fullSelection
            ? "%{x}<br>Orders per assigned user: %{y:.4f}<extra></extra>"
            : "%{x}<br>Night orders: %{y:,}<extra></extra>"
    }], {
        ...commonLayout,
        showlegend: false,
        yaxis: {
            ...commonLayout.yaxis,
            title: fullSelection
                ? "Night orders per assigned user"
                : "Night orders",
            rangemode: "tozero"
        }
    }, config);

}


// ==========================================
// LOAD BOTH CSV FILES
// ==========================================

async function loadDashboardData() {

    try {

        const [dashboardResponse, customerResponse] =
            await Promise.all([
                fetch("dashboard_summary.csv"),
                fetch("customer_kpi_summary.csv")
            ]);

        if (!dashboardResponse.ok) {
            throw new Error(
                "Could not load dashboard_summary.csv"
            );
        }

        if (!customerResponse.ok) {
            throw new Error(
                "Could not load customer_kpi_summary.csv"
            );
        }

        const [dashboardText, customerText] =
            await Promise.all([
                dashboardResponse.text(),
                customerResponse.text()
            ]);

        dashboardData = parseCSV(dashboardText);

        customerKpiData = parseCSV(customerText);

        console.log(
            "Dashboard data loaded:",
            dashboardData.length,
            "rows"
        );

        console.log(
            "Customer KPI data loaded:",
            customerKpiData.length,
            "rows"
        );

        populateWeekFilter();

        setupFilters();

        applyFilters();

        console.log(
            "Zippto dashboard and customer KPIs loaded successfully."
        );

    } catch (error) {

        console.error(
            "Dashboard data loading failed:",
            error
        );
    }
}


// ==========================================
// START DASHBOARD
// ==========================================

loadDashboardData();
