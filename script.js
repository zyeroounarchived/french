const story = [
  {
    stop: "Paris",
    speaker: "Léo",
    line: "Last croissant before your move? Paris still feels like our shared notebook.",
    fact: "Paris anchors Île-de-France and grew around the Seine, which made it a major trade and cultural center."
  },
  {
    stop: "Strasbourg",
    speaker: "Camille",
    line: "Strasbourg's half-timbered streets feel like a fairytale, but the station board keeps ticking forward.",
    fact: "Strasbourg sits near the Rhine in Grand Est and hosts key European institutions, including the European Parliament."
  },
  {
    stop: "Lyon",
    speaker: "Léo",
    line: "Between the Rhône and Saône, I wish time could flow backward for once.",
    fact: "Lyon lies at the confluence of two rivers and is famous for silk history, traboules, and bouchon cuisine."
  },
  {
    stop: "Marseille",
    speaker: "Camille",
    line: "The Mediterranean light in Marseille makes even goodbye look less frightening.",
    fact: "Marseille is France's oldest major city and one of the largest ports on the Mediterranean coast."
  },
  {
    stop: "Toulouse",
    speaker: "Léo",
    line: "The pink facades glow at sunset—like the city itself is trying to reassure me.",
    fact: "Toulouse, known as La Ville Rose, is an aerospace hub where Airbus has major operations."
  },
  {
    stop: "Biarritz",
    speaker: "Camille",
    line: "The Atlantic is loud tonight. Promise me distance won't rewrite us.",
    fact: "Biarritz is in the French Basque Country, known for surf culture and 19th-century seaside heritage."
  }
];

const stopLabel = document.getElementById("stop-label");
const speaker = document.getElementById("speaker");
const line = document.getElementById("line");
const fact = document.getElementById("fact");
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");

let index = 0;

function renderScene() {
  const scene = story[index];
  stopLabel.textContent = `Route stop ${index + 1}/${story.length}: ${scene.stop}`;
  speaker.textContent = scene.speaker;
  line.textContent = scene.line;
  fact.textContent = `Geography & culture fact: ${scene.fact}`;

  prevButton.disabled = index === 0;
  nextButton.disabled = index === story.length - 1;
}

prevButton.addEventListener("click", () => {
  if (index > 0) {
    index -= 1;
    renderScene();
  }
});

nextButton.addEventListener("click", () => {
  if (index < story.length - 1) {
    index += 1;
    renderScene();
  }
});

renderScene();
