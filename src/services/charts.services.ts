export async function getDevicesUsedData(
  timeFrame?: "monthly" | "yearly" | (string & {}),
) {
  // Fake delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const data = [
    {
      name: "Desktop",
      percentage: 0.65,
      amount: 1625,
    },
    {
      name: "Tablet",
      percentage: 0.1,
      amount: 250,
    },
    {
      name: "Mobile",
      percentage: 0.2,
      amount: 500,
    },
    {
      name: "Unknown",
      percentage: 0.05,
      amount: 125,
    },
  ];

  if (timeFrame === "yearly") {
    data[0].amount = 19500;
    data[1].amount = 3000;
    data[2].amount = 6000;
    data[3].amount = 1500;
  }

  return data;
}

export async function getPaymentsOverviewData(
  timeFrame?: "monthly" | "yearly" | (string & {}),
) {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (timeFrame === "yearly") {
    return {
      received: [
        { x: 2020, y: 4500 },
        { x: 2021, y: 6200 },
        { x: 2022, y: 7800 },
        { x: 2023, y: 9200 },
        { x: 2024, y: 10800 },
      ],
      due: [
        { x: 2020, y: 1480 },
        { x: 2021, y: 1720 },
        { x: 2022, y: 1950 },
        { x: 2023, y: 2300 },
        { x: 2024, y: 1200 },
      ],
    };
  }

  return {
    received: [
      { x: "Jan", y: 0 },
      { x: "Fév", y: 180 },
      { x: "Mar", y: 320 },
      { x: "Avr", y: 410 },
      { x: "Mai", y: 380 },
      { x: "Juin", y: 540 },
      { x: "Juil", y: 620 },
      { x: "Aoû", y: 490 },
      { x: "Sep", y: 670 },
      { x: "Oct", y: 750 },
      { x: "Nov", y: 590 },
      { x: "Déc", y: 840 },
    ],
    due: [
      { x: "Jan", y: 120 },
      { x: "Fév", y: 85 },
      { x: "Mar", y: 160 },
      { x: "Avr", y: 290 },
      { x: "Mai", y: 210 },
      { x: "Juin", y: 340 },
      { x: "Juil", y: 480 },
      { x: "Aoû", y: 370 },
      { x: "Sep", y: 520 },
      { x: "Oct", y: 610 },
      { x: "Nov", y: 430 },
      { x: "Déc", y: 380 },
    ],
  };
}

export async function getWeeksProfitData(timeFrame?: string) {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (timeFrame === "last week") {
    return {
      sales: [
        { x: "Sam", y: 33 },
        { x: "Dim", y: 44 },
        { x: "Lun", y: 31 },
        { x: "Mar", y: 57 },
        { x: "Mer", y: 12 },
        { x: "Jeu", y: 33 },
        { x: "Ven", y: 55 },
      ],
      revenue: [
        { x: "Sam", y: 10 },
        { x: "Dim", y: 20 },
        { x: "Lun", y: 17 },
        { x: "Mar", y: 7 },
        { x: "Mer", y: 10 },
        { x: "Jeu", y: 23 },
        { x: "Ven", y: 13 },
      ],
    };
  }

  return {
    sales: [
      { x: "Sam", y: 44 },
      { x: "Dim", y: 55 },
      { x: "Lun", y: 41 },
      { x: "Mar", y: 67 },
      { x: "Mer", y: 22 },
      { x: "Jeu", y: 43 },
      { x: "Ven", y: 65 },
    ],
    revenue: [
      { x: "Sam", y: 13 },
      { x: "Dim", y: 23 },
      { x: "Lun", y: 20 },
      { x: "Mar", y: 8 },
      { x: "Mer", y: 13 },
      { x: "Jeu", y: 27 },
      { x: "Ven", y: 15 },
    ],
  };
}

export async function getCampaignVisitorsData() {
  // Fake delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    total_visitors: 784_000,
    performance: -1.5,
    chart: [
      { x: "S", y: 168 },
      { x: "S", y: 385 },
      { x: "M", y: 201 },
      { x: "T", y: 298 },
      { x: "W", y: 187 },
      { x: "T", y: 195 },
      { x: "F", y: 291 },
    ],
  };
}

export async function getVisitorsAnalyticsData() {
  // Fake delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return [
    168, 385, 201, 298, 187, 195, 291, 110, 215, 390, 280, 112, 123, 212, 270,
    190, 310, 115, 90, 380, 112, 223, 292, 170, 290, 110, 115, 290, 380, 312,
  ].map((value, index) => ({ x: index + 1 + "", y: value }));
}

export async function getCostsPerInteractionData() {
  return {
    avg_cost: 560.93,
    growth: 2.5,
    chart: [
      {
        name: "Google Ads",
        data: [
          { x: "Sep", y: 15 },
          { x: "Oct", y: 12 },
          { x: "Nov", y: 61 },
          { x: "Dec", y: 118 },
          { x: "Jan", y: 78 },
          { x: "Feb", y: 125 },
          { x: "Mar", y: 165 },
          { x: "Apr", y: 61 },
          { x: "May", y: 183 },
          { x: "Jun", y: 238 },
          { x: "Jul", y: 237 },
          { x: "Aug", y: 235 },
        ],
      },
      {
        name: "Facebook Ads",
        data: [
          { x: "Sep", y: 75 },
          { x: "Oct", y: 77 },
          { x: "Nov", y: 151 },
          { x: "Dec", y: 72 },
          { x: "Jan", y: 7 },
          { x: "Feb", y: 58 },
          { x: "Mar", y: 60 },
          { x: "Apr", y: 185 },
          { x: "May", y: 239 },
          { x: "Jun", y: 135 },
          { x: "Jul", y: 119 },
          { x: "Aug", y: 124 },
        ],
      },
    ],
  };
}