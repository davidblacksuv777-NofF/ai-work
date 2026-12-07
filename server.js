const http = require("http");

const port = process.env.PORT || 3000;

const contextDeskData = {
  service: "ai-work",
  project: "Context Desk",
  coreProfile: {
    name: "Cultural & Personal Profile",
    fields: ["language", "region", "culturalPreferences", "religiousRules", "habits"]
  },
  coreDirections: [
    {
      id: "horeca",
      title: "Еда и рестораны (HoReCa)",
      triggers: ["национальные традиции", "халяль / кошер", "привычные домашние вкусы"]
    },
    {
      id: "fashion",
      title: "Одежда и стиль (Fashion)",
      triggers: ["культурные коды", "дресс-код / modest fashion", "региональные тренды"]
    },
    {
      id: "beauty",
      title: "Красота и уход (Beauty)",
      triggers: ["фототип кожи", "структура волос", "локальные стандарты ухода"]
    },
    {
      id: "ecommerce",
      title: "Локальный ритейл и товары (E-commerce)",
      triggers: ["привычные бренды", "продукты питания", "бытовые товары для диаспор и экспатов"]
    },
    {
      id: "entertainment",
      title: "Киноиндустрия и шоу-бизнес (Entertainment)",
      triggers: ["культурный бэкграунд", "юмор", "язык озвучки", "исторические отсылки"]
    }
  ],
  extendedDirections: [
    {
      id: "healthcare",
      title: "Здоровье и медицина (Healthcare)",
      triggers: ["врачи на родном языке", "аналоги лекарств", "национальное питание при диетах"]
    },
    {
      id: "local-services",
      title: "Услуги и специалисты (Local Services)",
      triggers: ["автосервисы / юристы / бухгалтеры / няни / репетиторы", "без языкового барьера"]
    },
    {
      id: "real-estate",
      title: "Недвижимость и быт (Real Estate & Living)",
      triggers: ["инфраструктура и школы", "планировка кухни", "парковка и бытовые привычки"]
    }
  ]
};

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ status: "ok", service: "ai-work", project: "Context Desk" }));
    return;
  }

  if (req.url === "/profile") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(contextDeskData.coreProfile, null, 2));
    return;
  }

  if (req.url === "/directions") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(
      JSON.stringify(
        {
          coreDirections: contextDeskData.coreDirections,
          extendedDirections: contextDeskData.extendedDirections
        },
        null,
        2
      )
    );
    return;
  }

  res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(contextDeskData, null, 2));
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Server listening on port ${port}`);
});
