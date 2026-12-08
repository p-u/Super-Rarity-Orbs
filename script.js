const illions = ["thousand","million","billion","trillion","quadrillion","quintillion","sextillion","septillion","octillion","nonillion","decillion","undecillion","duodecillion","tredecillion","quattuordecillion","quindecillion","sexdecillion","septendecillion","octodecillion","novemdecillion","vigintillion","unvigintillion","duovigintillion","trevigintillion","quattuorvigintillion","quinvigintillion","sexvigintillion","septenvigintillion","octovigintillion","novemvigintillion","trigintillion","untrigintillion","duotrigintillion","tretrigintillion","quattuortrigintillion","quintrigintillion","sextrigintillion","septentrigintillion","octotrigintillion","novemtrigintillion","quadragintillion","unquadragintillion","duoquadragintillion","trequadragintillion","quattuorquadragintillion","quinquadragintillion","sexquadragintillion","septenquadragintillion","octoquadragintillion","novemquadragintillion","quinquagintillion","unquinquagintillion","duoquinquagintillion","trequinquagintillion","quattuorquinquagintillion","quinquinquagintillion","sexquinquagintillion","septenquinquagintillion","octoquinquagintillion","novemquinquagintillion","sexagintillion","unsexagintillion","duosexagintillion","tresexagintillion","quattuorsexagintillion","quinsexagintillion","sexsexagintillion","septensexagintillion","octosexagintillion","novemsexagintillion","septuagintillion","unseptuagintillion","duoseptuagintillion","treseptuagintillion","quattuorseptuagintillion","quinseptuagintillion","sexseptuagintillion","septenseptuagintillion","octoseptuagintillion","novemseptuagintillion","octogintillion","unoctogintillion","duooctogintillion","treoctogintillion","quattuoroctogintillion","quinoctogintillion","sexoctogintillion","septenoctogintillion","octooctogintillion","novemoctogintillion","nonagintillion","unnonagintillion","duononagintillion","trenonagintillion","quattuornonagintillion","quinnonagintillion","sexnonagintillion","septennonagintillion","octononagintillion","novemnonagintillion","centillion","uncentillion"];
let lastVariantLevels = { spw3: -1, mn4: -1 };
const illionsShort = ["K","M","B","T","Qa","Qt","Sx","Sp","Oc","No","Dc","UDc","DDc","TDc","QaDc","QiDc","SxDc","SpDc","OcDc","NoDc","Vg","UVg","DVg","TVg","QaVg","QiVg","SxVg","SpVg","OcVg","NoVg","Tg","UTg","DTg","TTg","QaTg","QiTg","SxTg","SpTg","OcTg","NoTg","Qag","UQag","DQag","TQag","QaQag","QiQag","SxQag","SpQag","OcQag","NoQag","Qtg","UQtg","DQtg","TQtg","QaQtg","QiQtg","SxQtg","SpQtg","OcQtg","NoQtg","Sxg","USxg","DSxg","TSxg","QaSxg","QiSxg","SxSxg","SpSxg","OcSxg","NoSxg","Spg","USpg","DSpg","TSpg","QaSpg","QiSpg","SxSpg","SpSpg","OcSpg","NoSpg","Og","UOg","DOg","TOg","QaOg","QiOg","SxOg","SpOg","OcOg","NoOg","Ng","UNg","DNg","TNg","QaNg","QiNg","SxNg","SpNg","OcNg","NoNg","Ce","UCe"];
const rarities     = [1, 4, 15, 50, 250, 1200,7000, 30000,140000,750000,6e6, 2e7, 4.5e8, 7e9, 2.5e12, 7e13, 1.5e15, 3e16, 5.8e17, 1e20,  8e21,  7.5e23, 1.6e26, 5.5e27, 4e29,3.2e30,2.4e32,5e33,  1.5e35,  5e37,  8e38,  1.5e40,   2e41, 6e42, 5e44, 1e46, 1e47, 5e48, 1e50, 2.8e51, 2.8e53, 1.7e54, 5e55, 1e57,    5e58, 2.5e60, 2.5e62, 5e64, 2.5e67, 1.25e70, 1.7e71, 1e72];
const rarityNames = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Mythical', 'Exotic', 'Ethereal', 'Galactic', 'Divine', 'Transcendental', 'Angelic', 'Demonic', 'Void', 'Antimatter', 'Quantum', 'Extreme', 'Radiant', 'Celestial', 'Ascended', 'Forsaken', 'Astral', 'Supernova', 'Toxic', 'Nuclear', 'Lightning', 'Duke', 'Prince', 'King', 'Fusion', 'Fusion Mk. II', 'Fusion Mk. III', 'Fusion Mk. IV', 'Fusion Mk. V', 'Earth', 'City', 'Magma', 'Volcano', 'Earthquake', 'Country', 'Space', 'Planet', 'Solar System', 'Nebula', 'Galaxy', 'Universal', 'Timeless', 'Infinity', 'Absolute Infinity', 'Cosmic', 'Eschaton', 'Finality'];
var raritySizes = [5, 6, 6, 6, 7, 7, 7, 8, 8, 9, 9, 9, 10, 10, 10, 10, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15]
const baseRaritySizes = [5, 6, 6, 6, 7, 7, 7, 8, 8, 9, 9, 9, 10, 10, 10, 10, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15]
const rarityValues = [1, 4, 14, 35, 145, 450, 1600, 4800, 16000, 60000, 4e5, 8.25e5, 1.1e7, 6.7e7, 1.57e9, 1.62e10, 1.64e11, 1.72e12,      1.78e13,   9e14,  1.85e16,  4e17,  1.7e19, 2.9e20, 7.9e21, 3e22, 6e23, 3.5e24,  3.3e25, 1.9e27, 9e27, 5e28,    2.7e29, 2.6e30, 1e32, 7e32, 4e33, 8e34, 8e35, 1e37,   5e38,  1.2e39, 1.5e40, 1.2e41, 1.8e42,1.8e43,1.8e44,1.8e45,1.8e46,9e48,4e49, 1.35e50]
const rarityColours = ['#bbbbbb', '#bbbbbb', '#45bb45', '#45bb45', '#4545bb', '#4545bb', '#8845bb', '#8845bb', '#ff8800', '#ff8800', '#ff0000', '#ff0000', '#ff7b00', '#bb24bb', '#4800ff', '#000000', '#8200ff', '#000042', '#00c8ff', '#0084ff', '#82ff49', '#14c98d', '#ffffff', '#ffe500', '#ff0000', '#5c0000', '#333333', '#111111', '#c307eb', '#11053a', '#d946ff', '#ffffff', '#0ba67f', '#07fbdd', '#ef9a1f', '#fcf046', '#52e5f6', '#ffffff', '#0c1381', '#635cdd', '#9f0811', '#fb0102', '#fe4dfe', '#e167cf', '#ffa700', '#ff4000', '#1cd328', '#03660f', '#ffd600', '#ffc800', '#f0e606', '#ebc808', '#118cc1', '#49b5e2', '#70bfff', '#709dff', '#f59540', '#f79947', '#1618ff', '#00efff', '#ffff00', '#00efff', '#ffa500', '#00efff', '#ffbf00', '#ff0062', '#e4c81b', '#66e799', '#6e5445', '#38ffe1', '#082a61', '#06ade4', '#f93335', '#f77f27', '#1f030b', '#f21901', '#241912', '#7B6151', '#fdca00', '#d50b03', '#40275e', '#76569e', '#5dc500', '#0e5bb1', '#f9cd1c', '#0e162a', '#f87ec7', '#2987b8', '#78aede', '#feddee', '#1700de', '#f27a2f', '#311907', '#96722C', '#d5d5d5', '#6a6a6a', '#060c17', '#fac832', '#12062C', '#550A85', '#0D003D', '#5125A5', '#cc3e19', '#2d144f']
const weatherNames = ["Drizzle", "Rain", "Thunderstorm", "Snow", "Hail", "Avalanche", "Tornado", "Hurricane", "Asteroid Impact", "Meteor Shower"]
var weatherEff = [[0.5, 0, 0, 60], [0, 0.5, 0, 60], [0.5, 0.5, 0, 75], [1, 0.5, 0.1, 75], [1.25, 0.5, 0.25, 90], [2, 1, 0.5, 120], [2.5, 1.5, 0.5, 150], [3, 2, 1, 150], [4, 4, 1.5, 180], [6, 6, 2, 200]] // [[]] represents whole list, 1 weather is 1 list. 4 idx - Luck mult, Money mult, Diamonds mult (all additive), Weather duration (secs)
const weatherColours = ['#ADD8E6', '#4a90e2', '#4a4ae2', '#ffffff', '#87ABA5', '#e3f4ff', '#888888', '#555555', '#767676', '#242ab2']
const passiveWeatherNames = ["Sunny", "Windy", "Humid", "Arid", "Gusts", "Drought", "Monsoon", "Heatwave", "Aurora", "Supercell", "Tempest", "Cosmic", "Eclipse", "Paradigm", "Genesis", "Unreal", "Celestial", "Zenith", "Eon", "Omniversal"];
const passiveWeatherChances = [32.23, 21.84, 14.81, 10.04, 6.81, 4.61, 3.13, 2.12, 1.44, 0.97, 0.66, 0.45, 0.30, 0.21, 0.14, 0.09, 0.06, 0.04, 0.03, 0.02];
const passiveWeatherColours = ["#f5d76e", "#b9e4f5", "#75c8bc", "#d8b875", "#a9c9e9", "#c9bd83", "#4dbac2", "#ef9a55", "#90e7d4", "#8394ab", "#7386bb", "#8677d1", "#b9a8d5", "#f28ab4", "#fff2b3", "#ffb3d1", "#a6f1d8", "#f4e4ff", "#b3d8ff", "#ffe2ad"];
const CRITICAL_DROP_CHANCE = 0.01;
const weatherLuckUpgrades = [
    { rolls: 5, cost: 5, multiplier: 1.1 }, { rolls: 10, cost: 10, multiplier: 1.2 },
    { rolls: 25, cost: 15, multiplier: 1.35 }, { rolls: 50, cost: 25, multiplier: 1.5 },
    { rolls: 75, cost: 45, multiplier: 1.8 }, { rolls: 100, cost: 55, multiplier: 2 },
    { rolls: 150, cost: 75, multiplier: 2.3 }, { rolls: 200, cost: 80, multiplier: 2.6 },
    { rolls: 250, cost: 100, multiplier: 3 }, { rolls: 400, cost: 200, multiplier: 4 },
    { rolls: 600, cost: 350, multiplier: 5 }, { rolls: 800, cost: 500, multiplier: 6 },
    { rolls: 800, cost: 1000, multiplier: 7 }, { rolls: 1000, cost: 2000, multiplier: 8 },
    { rolls: 1500, cost: 5000, multiplier: 10 }, { rolls: 2000, cost: 10000, multiplier: 12 },
    { rolls: 2500, cost: 25000, multiplier: 15 }
];
const passiveWeatherEffects = [
    { luckMult: 1.05 },
    { moneyMult: 1.05 },
    { diamondGainMult: 1.05 },
    { luckMult: 1.05, moneyMult: 1.05 },
    { luckMult: 1.15 },
    { moneyMult: 1.15 },
    { diamondGainMult: 1.30 },
    { moneyMult: 1.25 },
    { weatherPointMult: 1.2, weatherPowerMult: 1.2 },
    { luckMult: 1.15, moneyMult: 1.15 },
    { apMult: 2.5 },
    { obtainedMult: 2 },
    { diamondGainMult: 1.4 },
    { moneyMult: 1.4, luckMult: 1.4 },
    { weatherPointMult: 1.75, weatherPowerMult: 1.75 },
    { luckMult: 1.5, moneyMult: 1.5, diamondGainMult: 1.5 },
    { diamondGainMult: 2, apMult: 2 },
    { allStatsMult: 1.75 },
    { diamondGainMult: 3, diamondChanceMult: 3 },
    { allStatsMult: 2, moneyMult: 5 }
];
const tutorialSteps = [
  { text: "Welcome to Super Rarity Orbs! Click Next after each step. Some steps have a goal that you need to meet first. Hold Next to show the text faster, or use the arrow to collapse the tutorial.", goal: null },
  { text: "Spawners release orbs onto the board. After colliding with the obstacles, each orb lands in a slot, and that slot's multiplier affects the money you earn. Rarer orbs give more money. You can upgrade your spawners or buy new ones. Passive weather is already active: check the top display for the current weather, its chance and time left, then read its boosts below.", goal: null },
  { text: "Orbs have different colours based on their rarity. Higher rarity orbs are worth more. There is a maximum of 50 orbs on the board at once; however Spawners 5 and above can spawn a total of 10 more (this can be improved). Spawner speed stops improving at 0.1 seconds. Later spawners have more Luck, but spawn more slowly.", goal: null },
  { text: "The Rarity Index shows each orb's chance, value, and how many you have found. It also shows the next three orbs you might get (the chance and rarity only, not the name). Luck is calculated from Spawner 1 by default; you can choose another unlocked spawner in the index. Below the rarity count, ROP means Rarity Obtained Points. It multiplies each rarity's count plus one, increasing your Money multiplier and granting TP at high totals.", goal: null },
  { text: "Scroll down to find more panels and features as you unlock them. Settings includes controls and save options. Export your save now and then, and keep a copy somewhere safe.", goal: null },
  { text: "Use your money to upgrade the Money Multiplier. Each upgrade increases the money you get from orbs. Buy one Money upgrade to continue.", goal: () => ({ current: game.currentUpgrades[0], target: 1, label: "Money upgrades" }) },
  { text: "Luck helps you find rarer orbs. Base Luck improves the Luck for ALL spawners! Upgrade Base Luck twice to improve your chances.", goal: () => ({ current: game.currentUpgrades[1], target: 2, label: "Base Luck upgrades" }) },
  { text: "Diamonds are a separate currency and have their own drop chance. It is used to unlock new features, allowing you to get rarer orbs. You can increase that chance with money. Buy one Diamond Chance upgrade to continue.", goal: () => ({ current: game.currentUpgrades[2], target: 1, label: "Diamond Chance upgrades" }) },
  { text: "Collect 50 Diamonds to unlock Rebirth; the first major feature! Diamonds are not affected by slot multipliers, so keep an eye on your total.", goal: () => ({ current: Math.floor(game.diamonds), target: 50, label: "Diamonds" }) },
  { text: "Unlock Rebirth when you have 50 Diamonds. Rebirthing resets your money, upgrades, and some Diamonds, but gives you a permanent Luck multiplier. Your unlocked spawners stay unlocked.", goal: () => ({ current: game.mechanicsUnlocked >= 1 ? 1 : 0, target: 1, label: "Rebirth unlocked" }) },
  { text: "Your first Rebirth costs $5,000 on Normal mode. Rebirth when you can afford it to gain a permanent Luck boost. The Rebirth button shows the current cost and the boost you will get. The progress bar at the top shows your cash, the requirement, and your progress percentage. Its scale is linear by default; you can switch to logarithmic in Settings.", goal: () => ({ current: game.rebirths, target: 1, label: "First Rebirth" }) },
  { text: "Save 250 Diamonds to unlock Boosts. They give temporary Money or Luck bonuses. Initially, at 25 Diamonds, Boosts are worth, but for every use, the price of Boosts increases linearly. Using both at the same time gives a much larger boost. Their timers reset when you Rebirth, so choose when to use them. ", goal: () => ({ current: game.mechanicsUnlocked >= 2 ? 1 : 0, target: 1, label: "Boosts unlocked" }) },
  { text: "Keep upgrading and Rebirthing. At 15 Rebirths, you can unlock the next feature. Rebirthing often is useful because each one adds to your permanent Luck multiplier. When you get 800 Diamonds, unlock the 'Rarities Unlocked boost Money' upgrade, giving you a huge progression jump.", goal: () => ({ current: game.rebirths, target: 15, label: "Rebirths" }) },
  { text: "After 15 Rebirths, save 1,600 Diamonds to unlock Tier. Tiering requires rare orbs too; check the Tier panel for the exact requirement. It resets much of your progress for a large boost and new features.", goal: () => ({ current: game.mechanicsUnlocked >= 4 ? 1 : 0, target: 1, label: "Tier unlock" }) },
  { text: "When you meet the requirement in the Tier panel, Tier up to gain a large Luck and Money boost, increase your spawn cap, and unlock the Skill Tree. Weather and automation unlock later. Check Settings for hotkeys, and export your save regularly.", goal: () => ({ current: game.tiers, target: 1, label: "Tier" }) },
  { text: "That's everything you need to get started. Keep upgrading, unlock new features, and see how far you can go. Have fun playing!", goal: null }
];
function asDecimal(value, fallback = 0) {
    if (value instanceof Decimal) return value;
    if (value == null || value === "") return new Decimal(fallback);
    try { return new Decimal(value); } catch { return new Decimal(fallback); }
}

const TUTORIAL_VERSION = 1;
let tutorialTypingTimer = null;
let tutorialIsHeld = false;
let tutorialVisibleChars = 0;
let tutorialCollapsed = false;
let tutorialInitialized = false;
const maxTier = 4
let pendingConfirmAction = null;

setAutoSave()

//If the user confirms the hard reset, resets all variables, saves and refreshes the page
function hardReset() {
    if (confirm("Are you sure you want to reset? You will lose everything!")) {
        reset()
        save()
        location.reload()
    }
}
  
function save() {
    game.lastSave = Date.now();
    localStorage.setItem("rarityOrbsSXLSave", JSON.stringify(game));
}
  
function setAutoSave() {
    setInterval(save, 5000);
    autosaveStarted = true;
}
  
function load() {
        reset()
        let loadgame = JSON.parse(localStorage.getItem("rarityOrbsSXLSave"))
        if (loadgame != null) {loadGame(loadgame)}
        buildBoard()
}
  
load()
updateBoostButtons()
  
function exportGame() {
    save()
    const text = btoa(JSON.stringify(game))
    const textarea = document.createElement("textarea")
    textarea.value = text
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand("copy")
    document.body.removeChild(textarea)
    alert("Copied to clipboard!")
}

function exportToFile() {
    save()
    const text = btoa(JSON.stringify(game))
    const blob = new Blob([text], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "SRO_Save.txt"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
}

function importGame() {
    loadgame = JSON.parse(atob(prompt("Input your save here:")))
    if (loadgame && loadgame != null && loadgame != "") {
        reset()
        loadGame(loadgame)
        save()
        location.reload()
    }
    else {
        alert("Invalid input.")
    }
}

function importFromFile() {
    document.getElementById("saveFileInput").click()
}

function handleFileImport(event) {
    const file = event.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = function(e) {
        const text = e.target.result
        try {
            const loadgame = JSON.parse(atob(text))
            if (loadgame && loadgame != null) {
                reset()
                loadGame(loadgame)
                save()
                location.reload()
            } else {
                alert("Invalid save file.")
            }
        } catch (err) {
            alert("Error parsing save file.")
        }
    }
    reader.readAsText(file)
}

function getBoostCost(id) {
  const b = game.boostData[id];
  return b.baseCost + b.uses * b.increment;
}
  
function loadGame(loadgame) {
    const oldTutorialSave = loadgame.tutorialVersion !== TUTORIAL_VERSION;
    let loadKeys = Object.keys(loadgame);
    for (i=0; i<loadKeys.length; i++) {
        if (loadgame[loadKeys[i]] != "undefined") {
            let thisKey = loadKeys[i];
            if (Array.isArray(loadgame[thisKey])) {
                game[loadKeys[i]] = loadgame[thisKey].map((x) => {return x})
            }
            else if (thisKey === 'skillTreeUpgs') {
                for (const cat in loadgame.skillTreeUpgs) {
                    if (game.skillTreeUpgs[cat]) {
                        if (loadgame.skillTreeUpgs[cat].bought) {
                            // Ensure the array matches the current length of upgrades
                            loadgame.skillTreeUpgs[cat].bought.forEach((val, idx) => {
                                if (game.skillTreeUpgs[cat].bought[idx] !== undefined) {
                                    game.skillTreeUpgs[cat].bought[idx] = val;
                                }
                            });
                        }
                        if (loadgame.skillTreeUpgs[cat].unlocked) {
                            loadgame.skillTreeUpgs[cat].unlocked.forEach((val, idx) => {
                                if (game.skillTreeUpgs[cat].unlocked[idx] !== undefined) {
                                    game.skillTreeUpgs[cat].unlocked[idx] = val;
                                }
                            });
                        }
                    }
                }
            }
            else {game[loadKeys[i]] = loadgame[loadKeys[i]]}
        }
    }

    const savedRebirths = Number(game.rebirths);
    game.rebirths = Number.isFinite(savedRebirths) && savedRebirths >= 0 ? Math.floor(savedRebirths) : 0;
    const savedDiamonds = Number(game.diamonds);
    game.diamonds = Number.isFinite(savedDiamonds) && savedDiamonds >= 0 ? savedDiamonds : 0;
    const savedTotalDiamonds = Number(game.totalDiamonds);
    game.totalDiamonds = Number.isFinite(savedTotalDiamonds) && savedTotalDiamonds >= 0 ? savedTotalDiamonds : 0;

    game.money = asDecimal(game.money);
    game.totalMoney = asDecimal(game.totalMoney);
    game.moneyMultiplier = asDecimal(game.moneyMultiplier, 1);
    game.baseLuck = asDecimal(game.baseLuck, 1);
    const savedBaseLuckCap = loadgame.baseLuckCap == null ? null : asDecimal(loadgame.baseLuckCap, 1);
    const legacyBaseLuckCap = Decimal.pow(2, Number(game.rebirths) || 0)
        .times(Decimal.pow(3, Number(game.tiers) || 0))
        .times(Decimal.pow(1.2, Number(game.currentUpgrades?.[1]) || 0));
    game.baseLuckCap = savedBaseLuckCap || Decimal.max(asDecimal(loadgame.baseLuck, game.baseLuck), legacyBaseLuckCap).max(1);
    game.totalLuck = asDecimal(game.totalLuck, 1);
    game.bestLuck = asDecimal(game.bestLuck, 1);
    game.diamondLuck = asDecimal(game.diamondLuck, 1);
    game.moneyAvgRate = asDecimal(game.moneyAvgRate);
    game.ttlOrbSpawn = asDecimal(game.ttlOrbSpawn);
    game.spawnerLuck = (Array.isArray(game.spawnerLuck) ? game.spawnerLuck : []).map(value => asDecimal(value, 1));
    game.orbsObtained = (Array.isArray(game.orbsObtained) ? game.orbsObtained : []).map(value => asDecimal(value));
    game.targetRarityId = game.targetRarityId === null || game.targetRarityId === undefined
        ? null
        : Number.isInteger(game.targetRarityId) && game.targetRarityId >= 0 && game.targetRarityId <= rarities.length ? game.targetRarityId : null;
    game.ignoreSpawnerLuck = game.ignoreSpawnerLuck === true;
    if (game.mostValuableOrb) game.mostValuableOrb.value = asDecimal(game.mostValuableOrb.value);
    if (!Array.isArray(game.moneyHistory)) game.moneyHistory = [];
    game.moneyHistory = game.moneyHistory.map(entry => ({ ...entry, amt: asDecimal(entry.amt) }));
    game.ropValue = getROPValue();
    game.ropLog10 = game.ropValue.log10();
    game.ropMoneyMultiplier = game.ropLog10.div(150).add(1);

    if (oldTutorialSave) {
        const hasProgress = game.rebirths > 0 || game.tiers > 0 || game.mechanicsUnlocked > 0 ||
            game.diamonds >= 50 || game.totalMoney.gt(0) || game.ttlOrbSpawn.gt(0) || game.timePlayed > 0 ||
            (Array.isArray(game.currentUpgrades) && game.currentUpgrades.some(level => level > 0));
        game.tutorialStep = hasProgress ? tutorialSteps.length : 0;
        game.tutorialVersion = TUTORIAL_VERSION;
    }
    if (!Array.isArray(loadgame.weatherStacks) || loadgame.weatherStacks.length !== 10) {
        game.weatherStacks = Array.from({length: 10}, (_, index) => {
            const remaining = Number(game.weatherDuration?.[index]) || 0;
            return remaining > 0 ? [{ remaining }] : [];
        });
    } else {
        game.weatherStacks = loadgame.weatherStacks.map(stacks => Array.isArray(stacks) ? stacks : []);
    }
    game.passiveWeatherStacks = Array.isArray(loadgame.passiveWeatherStacks) && loadgame.passiveWeatherStacks.length === passiveWeatherNames.length
        ? loadgame.passiveWeatherStacks.map(stacks => Array.isArray(stacks) ? stacks : [])
        : Array.from({length: passiveWeatherNames.length}, () => []);
    game.weatherGainMult = { allStats: 1, money: 1, diamonds: 1, diamondChance: 1, weatherPoints: 1, weatherPower: 1, automationPoints: 1, obtained: 1 };
    game.weatherGainMult.luck = 1;
    if (!Number.isFinite(game.passiveWeatherCooldown)) game.passiveWeatherCooldown = 180;
    if (!Number.isFinite(game.passiveWeatherRollsThisTier)) game.passiveWeatherRollsThisTier = 0;
    if (!Number.isInteger(game.weatherLuckLevel)) game.weatherLuckLevel = 0;
    game.weatherLuckLevel = Math.max(0, Math.min(weatherLuckUpgrades.length, game.weatherLuckLevel));
    game.weatherLuckMultiplier = game.weatherLuckLevel > 0 ? weatherLuckUpgrades[game.weatherLuckLevel - 1].multiplier : 1;
    if (!Number.isFinite(game.ropAwardedTP)) game.ropAwardedTP = 0;
    if (game.rebirthProgressLogarithmic == null) game.rebirthProgressLogarithmic = false;
    if (game.rebirthAnimationEnabled == null) game.rebirthAnimationEnabled = true;
    if (game.tierAnimationEnabled == null) game.tierAnimationEnabled = true;
    if (!game.tutorialCollapsed) game.tutorialCollapsed = false;
    if (!game.automation) game.automation = { levels: [0, 0, 0, 0, 0], timers: [0, 0], scales: [1.8, 1.8], enabled: [true, true] };
    if (!Array.isArray(game.automation.levels)) game.automation.levels = [0, 0, 0, 0];
    const legacyAutoPotionBought = (!Array.isArray(loadgame.automation?.levels) || loadgame.automation.levels.length < 5)
        && Number(loadgame.skillTreeUpgs?.boost?.bought?.[3] || 0) > 0;
    if (legacyAutoPotionBought) {
        game.automation.levels[4] = 1;
        game.skillTreeUpgs.boost.bought[3] = 0;
    }
    while (game.automation.levels.length < 5) game.automation.levels.push(0);
    if (game.autoPotionEnabled == null) game.autoPotionEnabled = false;

    if (game.qpRefunded !== true) {
        // One-time reset of max and rless categories to TP-refund them
        if (game.skillTreeUpgs.max && game.skillTreeUpgs.max.bought) {
            game.skillTreeUpgs.max.bought.fill(0);
        }
        if (game.skillTreeUpgs.rless && game.skillTreeUpgs.rless.bought) {
            game.skillTreeUpgs.rless.bought.fill(0);
        }
        game.qpRefunded = true;
    }
    if (!Number.isInteger(loadgame.qpRespecsAvailable)) game.qpRespecsAvailable = Math.max(0, Number(loadgame.tiers) || 0);
    else game.qpRespecsAvailable = Math.max(0, loadgame.qpRespecsAvailable);
    if (!Number.isInteger(game.qpMaxPenalty)) game.qpMaxPenalty = 0;
    if (game.automation && !game.automation.enabled) {
        game.automation.enabled = [true, true];
    }
    if (game.extUpgCosts[1] < 10000) {
        game.extUpgCosts[1] = 10000;
    }
    let val = Math.log(game.extUpgCosts[1] / 25000) / Math.log(4)
    if (Math.abs(val - Math.round(val)) < 0.001 && val >= 0) {
        let level = Math.round(val);
        game.extUpgCosts[1] = 10000 * (5 ** level);
    }
    if (game.orbsObtained.length < 99) {
        while (game.orbsObtained.length < 99) {
            game.orbsObtained.push(0);
        }
    }

    while (game.spawnIntervals.length < 7) {
        let i = game.spawnIntervals.length;
        if (i == 3) {
            game.spawnIntervals.push(10000)
            game.spawnerLuck.push(new Decimal(10))
            game.upgradeCosts.push(1e10)
            game.upgradeCosts.push(1e9)
        } else if (i == 4) {
            game.spawnIntervals.push(50000)
            game.spawnerLuck.push(new Decimal(100))
            game.upgradeCosts.push(5e15)
            game.upgradeCosts.push(2.5e15)
        } else if (i == 5) {
            game.spawnIntervals.push(120000)
            game.spawnerLuck.push(new Decimal(1000))
            game.upgradeCosts.push(1e20)
            game.upgradeCosts.push(1e22)
        } else if (i == 6) {
            game.spawnIntervals.push(250000)
            game.spawnerLuck.push(new Decimal(25000))
            game.upgradeCosts.push(1e38)
            game.upgradeCosts.push(1e33)
        }
    }
    if (game.spawnIntervals[6] > 250000) {
        game.spawnIntervals[6] = 250000
    }
    if (game.extUpgCosts.length == 2) {
        game.extUpgCosts.push(10)
    }
    if (game.extUpgCosts.length == 3) {
        game.extUpgCosts.push(500000)
    }
    if (game.extUpgCosts[3] == 5000) {
        game.extUpgCosts[3] = 500000
    }
    if (game.moneyAvgRate == null) {
        game.moneyAvgRate = new Decimal(0)
    }
    if (game.diamondAvgRate == null) {
        game.diamondAvgRate = 0
    }
    if (game.skillTreeUpgs["rless"]["bought"].length == 4) {
        game.skillTreeUpgs["rless"]["bought"].push(0)
        game.skillTreeUpgs["max"]["bought"].push(0)
        game.skillTreeUpgs["boost"]["bought"].push(0)
        game.skillTreeUpgs["main"]["bought"].push(0)
        game.skillTreeUpgs["spawner"]["bought"].push(0)
    }
    
    if (game.mechanicsUnlocked == 0) {
        if (game.boostsUnlocked) game.mechanicsUnlocked = 1
        if (game.rebirthUnlocked) game.mechanicsUnlocked = 2
        if (game.tierUnlocked) game.mechanicsUnlocked = 4
    }
    if (game.boostData[6] == undefined) {
        game.boostData[6] = { baseCost: 250, increment: 50, uses: 0 }
    }

    if (game.boostTimes.length == 3) {
        game.boostTimes.push(0)
    }
    if (game.accurateTimePlayed == 0) {
        game.accurateTimePlayed = game.timePlayed
    }
    game.inSkillTree = false;
    document.getElementById("skillTree").style.display = "none";

    //Boosts
    if (game.boostTimes[0] == 0) {
        document.getElementsByClassName("boostText")[0].style.color = "#bbb"
        document.getElementsByClassName("boostText")[0].innerText = "2x money gain - 0:00:00 (Inactive)"
    }
    else {
        document.getElementsByClassName("boostText")[0].style.color = "#8f8"
        document.getElementsByClassName("boostText")[0].innerText = "2x money gain - " + formatBoostTime(game.boostTimes[0])
    }
    if (game.boostTimes[1] == 0) {
        document.getElementsByClassName("boostText")[1].style.color = "#bbb"
        document.getElementsByClassName("boostText")[1].innerText = "2x luck - 0:00:00 (Inactive)"
    }
    else {
        document.getElementsByClassName("boostText")[1].style.color = "#8f8"
        document.getElementsByClassName("boostText")[1].innerText = "2x luck - " + formatBoostTime(game.boostTimes[1])
    }
    document.getElementsByClassName("boostText")[2].innerText = "Duplicate cooldown: " + formatBoostTime(game.boostTimes[2])
    document.getElementById("unlockWeatherButton").style.display = "none";
    document.getElementById("weather").style.display = "none";
    if (game.mechanicsUnlocked >= 1) {
        document.getElementById("rebirth").style.display = "inline-block";
        document.getElementById("unlockRebirthButton").style.display = "none";
        document.getElementById("unlockBoostsButton").style.display = "inline-block";
    }
    if (game.mechanicsUnlocked >= 2) {
        document.getElementById("boosts").style.display = "inline-block";
        document.getElementById("unlockBoostsButton").style.display = "none";
        document.getElementById("unlockRBM").style.display = "inline-block";
    }
    if (game.mechanicsUnlocked >= 3) {
        document.getElementById("unlockRBM").style.display = "none";
        document.getElementById("unlockTierButton").style.display = "inline-block";
    }
    if (game.mechanicsUnlocked >= 4) {
        document.getElementById("tier").style.display = "inline-block";
        document.getElementById("unlockTierButton").style.display = "none";
        document.getElementById("unlockWeatherButton").style.display = "inline-block";
    }
    if (game.mechanicsUnlocked >= 5) {
        document.getElementById("unlockWeatherButton").style.display = "none";
        document.getElementById("weather").style.display = "inline-block";
    }
    game.boostData[1].increment = 15
    game.boostData[3].increment = 15
    game.boostData[2].increment = 100
    game.boostData[4].increment = 100
    game.boostData[6].increment = 75
    game.boostData[1].increment = 15
    game.boostData[3].increment = 15
    game.boostData[1].baseCost = 25
    game.boostData[3].baseCost = 25
    game.boostData[2].baseCost = 250
    game.boostData[4].baseCost = 250
    if (game.boostData[2].baseCost > 250) {
        game.boostData[2].baseCost -= 150
        game.boostData[4].baseCost -= 150
    }
    if ((Math.log(game.extUpgCosts[2] / 10)/Math.log(4)) != Math.floor((Math.log(game.extUpgCosts[2] / 10)/Math.log(4)))) {
        game.extUpgCosts[2] = 10 * (4 ** (Math.log(game.extUpgCosts[2] / 10)/Math.log(5)))
    }

    let add = Math.log(game.extUpgCosts[0] / 1e33)/Math.log(1e15) + (Math.log(game.extUpgCosts[1] / 10000)/Math.log(5)) + (Math.log(game.extUpgCosts[2] / 10)/Math.log(4))
    add = add + (Math.log(game.extUpgCosts[3] / 500000)/Math.log(4))
    game.maxTP = game.tiers + add
    game.currentTP = game.tiers + add - (game.spentTP || 0)
    if (game.tiers >= 1) {
        game.maxTP++
        game.currentTP++
    }
    
    //Update upgrade text
    recalcCurrentUpgrades()
    updateAllUpgradeText()
    updateVisuals()
    
    //Rarity list
    game.raritiesDisplayed = 0
    updateRarityList()
    const rarityIndexSpawnerInput = document.getElementById("rarityIndexSpawner");
    rarityIndexSpawnerInput.value = Number.isInteger(game.rarityIndexSpawner) ? game.rarityIndexSpawner : 1;
    document.getElementById("targetRarityIdInput").value = game.targetRarityId === null ? "" : game.targetRarityId;
    document.getElementById("targetRarityIdInput").max = rarities.length;
    updateRarityIndexSource();
    
    if (game.difficulty) {
        document.getElementById("difficultySelect").value = game.difficulty;
    } else {
        game.difficulty = "orig"; // Default if missing
        document.getElementById("difficultySelect").value = "orig";
    }
    updateWeatherChance()
    game.ttlOrbSpawn = game.orbsObtained.reduce((acc, currentValue) => acc.add(currentValue), new Decimal(0));

    if (game.maxTP < 7) {
        document.querySelector("#unlockMWTGTP").classList.remove('hidden');
        document.querySelector("#weatherTP").classList.add('hidden');
        document.querySelector("#orbspawnTP").classList.add('hidden');
    } else if (game.maxTP < 12) {
        document.querySelector("#unlockMWTGTP").innerHTML = "Get 12 Max TP to unlock another way to gain TP!"
        document.querySelector("#weatherTP").classList.remove('hidden');
        document.querySelector("#orbspawnTP").classList.add('hidden');
    } else {
        document.querySelector("#unlockMWTGTP").classList.add('hidden');
        document.querySelector("#weatherTP").classList.remove('hidden');
        document.querySelector("#orbspawnTP").classList.remove('hidden');
    }
    if (game.rebBaseCost == 2500) {
        game.rebBaseCost = 2000
    }
    if (game.difficulty === "orig") game.rebBaseCost = 5000;

    recalculateSpentPoints();
    if (game.weatherPower == 0) {
        game.weatherPower = Math.floor(game.weatherRolled * (1.2**game.weatherUnlocked))
    }
}

function spawn(id) {
    // Keep the spawn loop alive even if one orb update hits a runtime error.
    setTimeout(() => spawn(id), game.spawnIntervals[id-1]);
    if (game.inSkillTree) {
        return;
    }
    if (game.spawnersUnlocked >= id) {
        createOrb(id);
        if (Math.random() < getSTUpAmt("SPW-4")*0.1) createOrb(id); // double spawn
    }
}

for (let i = 1; i <= 7; i++) {
    spawn(i)
}

function format(x, precision = 0, forceLargeFormat = false) {
	if (x == null) x = 0;
	if (x instanceof Decimal) {
		if (Number.isNaN(x.sign) || Number.isNaN(x.layer) || Number.isNaN(x.mag)) return "NaN";
		if (x.sign < 0) return "-" + format(x.neg(), precision, forceLargeFormat);
		if (x.mag === Number.POSITIVE_INFINITY) return "Infinity";
		const asNumber = x.toNumber();
		if (Number.isFinite(asNumber)) return formatNumber(asNumber, precision, forceLargeFormat);
		const exponent = x.log10().floor().toNumber();
		if (game.numberFormat !== "scientific" && Number.isFinite(exponent)) {
			const tier = Math.floor(exponent / 3);
			const suffixes = game.numberFormat === "standardLong" ? illions : illionsShort;
			if (tier > 0 && tier - 1 < suffixes.length) {
				const mantissa = x.div(Decimal.pow(1000, tier)).toNumber();
				return mantissa.toFixed(2) + (game.numberFormat === "standardLong" ? " " : "") + suffixes[tier - 1];
			}
		}
        const numberFormatting = globalThis.NumberFormatting;
        if (numberFormatting) {
            numberFormatting.setNotation(game.numberFormat === "scientific" ? "scientific" : "default");
            return numberFormatting.format(x, Math.max(2, precision));
        }
        return x.toStringWithDecimalPlaces(Math.max(2, precision));
	}
	return formatNumber(x, precision, forceLargeFormat);
}

function formatNumber(x,precision=0,forceLargeFormat=false) {
	if (Number.isNaN(x)) return "NaN";
	if (x==Infinity) {return "Infinity"}
	if (x==-Infinity) {return "-Infinity"}
	else if (game.numberFormat == "standard" && (forceLargeFormat || x>=1e9)) {
		let exponent = Math.floor(Math.log10(x) / 3)
		return (x/(1000**exponent)).toFixed(2) + illionsShort[exponent-1]
	}
	else if (game.numberFormat == "standardLong" && (forceLargeFormat || x>=1e9)) {
		let exponent = Math.floor(Math.log10(x) / 3)
		return (x/(1000**exponent)).toFixed(2) + " " + illions[exponent-1]
	}
	else if (game.numberFormat == "scientific" && (forceLargeFormat || x>=1e9)) {
		let exponent = Math.floor(Math.log10(x))
		return (Math.floor(x/(10**exponent)*100)/100).toFixed(2) + "e" + exponent
	}
    else if (x >= 1000) {
		return Math.floor(x).toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')
	}
	else {
		const magnitude = Math.abs(x);
		const highestPrecision = magnitude === 0 ? 100 : 2 - Math.floor(Math.log10(magnitude));
		const requestedPrecision = Number.isFinite(Number(precision)) ? Math.trunc(Number(precision)) : 0;
		const decimalPlaces = Math.max(0, Math.min(100, requestedPrecision, highestPrecision));
		return x.toFixed(decimalPlaces)
	}
}

function formatMultiplierValue(value) {
    const formatted = format(value, 2);
    return formatted
        .replace(/(\.\d*?[1-9])0+(?=[A-Za-z\s]|e|$)/, "$1")
        .replace(/\.0+(?=[A-Za-z\s]|e|$)/, "");
}

function interpolateLogScale(fromValue, toValue, progress) {
    const from = asDecimal(fromValue, 1);
    const to = asDecimal(toValue, 1);
    if (!from.gt(0) || !to.gt(0)) {
        return from.add(to.sub(from).times(progress));
    }
    const fromLog = from.log10();
    const toLog = to.log10();
    return Decimal.pow(10, fromLog.add(toLog.sub(fromLog).times(progress)));
}

function getROPValue() {
    return (game.orbsObtained || []).reduce((product, count) => product.times(asDecimal(count).add(1)), new Decimal(1));
}

function getROPLog10() {
    return getROPValue().log10();
}

function updateROPBonuses() {
    const ropValue = game.ropValue instanceof Decimal ? game.ropValue : getROPValue();
    const log10ROP = ropValue.log10();
    game.ropValue = ropValue;
    game.ropLog10 = log10ROP;
    game.ropMoneyMultiplier = log10ROP.div(150).add(1);
    const logAsNumber = log10ROP.toNumber();
    const bonusTP = Number.isFinite(logAsNumber) ? Math.floor(logAsNumber / 50) : Number.MAX_SAFE_INTEGER;
    const previousBonusTP = Math.max(0, Number(game.ropAwardedTP) || 0);
    if (bonusTP > previousBonusTP) {
        const gainedTP = bonusTP - previousBonusTP;
        game.maxTP = (Number(game.maxTP) || 0) + gainedTP;
        game.currentTP = (Number(game.currentTP) || 0) + gainedTP;
    }
    game.ropAwardedTP = bonusTP;
    return { ropValue, log10ROP, bonusTP };
}

function formatROP(ropValue) {
    const value = asDecimal(ropValue, 1).max(1);
    const exponent = value.log10().floor();
    const mantissa = value.div(Decimal.pow(10, exponent));
    const mantissaText = globalThis.NumberFormatting
        ? (globalThis.NumberFormatting.setNotation(game.numberFormat === "scientific" ? "scientific" : "default"), globalThis.NumberFormatting.format(mantissa, 2))
        : mantissa.toStringWithDecimalPlaces(2);
    return `${mantissaText}e${exponent.toStringWithDecimalPlaces(0)}`;
}

function getRebirthDiamondMultiplier(rebirths) {
    if (rebirths < 30) return 1;
    const base = (0.02 * rebirths) + 0.4;
    return rebirths >= 60 ? base * (1.01 ** (rebirths - 60)) : base;
}

function getRebirthAutomationPointMultiplier(rebirths) {
    return rebirths >= 100 ? (0.05 * rebirths) - 4 : 1;
}

function getRebirthPlan() {
    const rebirthsValue = Number(game.rebirths);
    game.rebirths = Number.isFinite(rebirthsValue) && rebirthsValue >= 0 ? Math.floor(rebirthsValue) : 0;
    const difficultyDefaults = {
        orig: { baseCost: 5000, scaling: 3.5 },
        easy: { baseCost: 2000, scaling: 3.46 },
        baby: { baseCost: 10000, scaling: 3.37 },
        extreme: { baseCost: 25000, scaling: 3.56 }
    };
    const defaults = difficultyDefaults[game.difficulty] || difficultyDefaults.orig;
    let rebBaseCost = Number(game.rebBaseCost);
    if (!Number.isFinite(rebBaseCost) || rebBaseCost <= 0) rebBaseCost = defaults.baseCost;
    let rebScaling = Number(game.rebScaling);
    if (!Number.isFinite(rebScaling) || rebScaling <= 1) rebScaling = defaults.scaling;
    const mn5Level = Number(getSTUpAmt("MN-5"));
    const safeMn5Level = Number.isFinite(mn5Level) && mn5Level > 0 ? mn5Level : 0;
    const baseCost = rebBaseCost / (2 ** safeMn5Level);
    const bulk = document.getElementById("bulkReb").checked && getSTUpAmt("MAX-3") >= 1;
    let count = 1;
    if (bulk) {
        const moneyForBulk = asDecimal(game.money);
        const projectedTotal = Math.floor(moneyForBulk.div(baseCost).log(rebScaling).toNumber() + 1);
        if (Number.isFinite(projectedTotal)) count = Math.max(projectedTotal - game.rebirths, 1);
    }
    if (!Number.isSafeInteger(count) || count < 1) count = 1;
    const required = new Decimal(baseCost).times(Decimal.pow(rebScaling, game.rebirths + count - 1));
    return { bulk, count, required, nextCost: required.times(rebScaling) };
}

function updateRebirthButton() {
    const plan = getRebirthPlan();
    const bulkRequested = document.getElementById("bulkReb").checked;
    document.getElementById("rebirthButtonTitle").textContent = plan.bulk ? "Rebirth (BULK ON)" : (bulkRequested ? "Rebirth (BULK OFF)" : "Rebirth");
    const costText = document.getElementById("rebirthCostText");
    costText.textContent = `$${format(game.money)} / $${format(plan.required)}`;
    costText.style.color = asDecimal(game.money).gte(plan.required) ? "#2e6f40" : "#950606";
    document.getElementById("rebirthLuckText").textContent = `Luck x${format(2 ** game.rebirths)} >> x${format(2 ** (game.rebirths + plan.count))}`;
    const bulkDetails = document.getElementById("rebirthBulkDetails");
    bulkDetails.hidden = !plan.bulk;
    bulkDetails.textContent = plan.bulk
        ? `+${format(plan.count)} Rebirths · Next costs $${format(plan.nextCost)}`
        : "";
}

function buyWeatherLuckUpgrade() {
    const level = Math.max(0, Math.min(weatherLuckUpgrades.length, Number(game.weatherLuckLevel) || 0));
    const next = weatherLuckUpgrades[level];
    if (!next || game.weatherRolled < next.rolls || game.weatherpts < next.cost) return;
    game.weatherpts -= next.cost;
    game.weatherLuckLevel = level + 1;
    game.weatherLuckMultiplier = next.multiplier;
    updateWeatherChance();
    updateWeatherStats();
    updateText();
    updateVisuals();
    save();
}

function updateWeatherLuckUpgradeUI() {
    const button = document.getElementById("weatherLuckUpgrade");
    if (!button) return;
    const level = Math.max(0, Math.min(weatherLuckUpgrades.length, Number(game.weatherLuckLevel) || 0));
    const multiplier = level > 0 ? weatherLuckUpgrades[level - 1].multiplier : 1;
    game.weatherLuckMultiplier = multiplier;
    const next = weatherLuckUpgrades[level];
    if (!next) {
        setUpgradeButtonHTML(button, `Weather Luck x${format(multiplier, 2)} (MAXED)`);
        button.disabled = true;
        button.style.backgroundImage = "linear-gradient(#888, #666)";
        button.style.border = "2px solid #555";
        return;
    }
    button.disabled = false;
    const canAfford = game.weatherRolled >= next.rolls && game.weatherpts >= next.cost;
    setUpgradeButtonHTML(button, `Increase Weather Luck<br>x${format(multiplier, 2)} &gt;&gt; x${format(next.multiplier, 2)}<br>Requires ${format(next.rolls)} Weather Rolls + ${format(next.cost)} WP`);
    button.style.backgroundImage = canAfford ? "linear-gradient(#9e9, #7c7)" : "linear-gradient(#fff, #bbb)";
    button.style.border = canAfford ? "2px solid #060" : "2px solid #888";
}

function getRarity(spawner) {
    const baseLuck = asDecimal(game.totalLuck);
    const spawnerLuckMultiplier = game.ignoreSpawnerLuck ? new Decimal(1) : asDecimal(game.spawnerLuck[spawner - 1], 1);
    const spawnerLuck = baseLuck.times(spawnerLuckMultiplier);
    const effectiveLuck = spawnerLuck.times(1e6);
    let highestRarity = 0;
    while (highestRarity < rarities.length - 1 && new Decimal(rarities[highestRarity]).lt(effectiveLuck)) {
        highestRarity++;
    }
    var rarity = Math.random();
    for (var i = highestRarity; i>0; i--) {
        if (new Decimal(rarity).lt(spawnerLuck.div(rarities[i]))) {
            return i + 1;
        }
    }
    return 1
}

function getTargetBaseLuck() {
    const targetId = Number.isInteger(game.targetRarityId) ? game.targetRarityId : 0;
    const baseLuckCap = asDecimal(game.baseLuckCap, game.baseLuck).max(1);
    if (targetId === 0) return baseLuckCap;

    // Tune just below the rarity's peak threshold so adjacent rarities remain possible.
    const targetLuck = new Decimal(rarities[Math.max(0, Math.min(rarities.length - 1, targetId - 1))]).times(0.999);
    let otherLuckMultipliers = new Decimal(game.boostTimes[1] ? 2 : 1).times(game.diamondLuck);
    if (game.tiers >= 1) {
        otherLuckMultipliers = otherLuckMultipliers.times(1.1 ** getSTUpAmt("MN-2")).times(1.3 ** getSTUpAmt("MN-5"));
    }
    otherLuckMultipliers = otherLuckMultipliers.times(game.weatherMult[0] * game.weatherGainMult.luck);
    const unlockedSpawnerCount = Math.max(1, Math.min(game.spawnersUnlocked || 1, game.spawnerLuck.length));
    const strongestUnlockedSpawnerLuck = game.ignoreSpawnerLuck
        ? new Decimal(1)
        : game.spawnerLuck.slice(0, unlockedSpawnerCount).reduce(
            (strongest, luck) => Decimal.max(strongest, asDecimal(luck, 1)),
            new Decimal(1)
        );
    otherLuckMultipliers = otherLuckMultipliers.times(strongestUnlockedSpawnerLuck);
    // High Rebirth, Tier, and Spawner multipliers can require Base Luck below x1
    // to make low rarity IDs rollable again.
    const desiredBaseLuck = otherLuckMultipliers.gt(0) ? targetLuck.div(otherLuckMultipliers) : baseLuckCap;
    return desiredBaseLuck.min(baseLuckCap);
}

function getRarityLuckForSpawner(spawnerIndex) {
    const multiplier = game.ignoreSpawnerLuck || spawnerIndex === 0 ? new Decimal(1) : asDecimal(game.spawnerLuck[spawnerIndex - 1], 1);
    return asDecimal(game.totalLuck).times(multiplier);
}

function applyTargetBaseLuck() {
    game.baseLuck = game.targetRarityId === null ? asDecimal(game.baseLuckCap, game.baseLuck) : getTargetBaseLuck();
}

function formatTime(x) {
    let hr = Math.floor(x/3600)
    let min = Math.floor(x/60) - hr*60
    let sec = x - hr*3600 - min*60
    return String(hr) + ":" + String(min).padStart(2, "0") + ":" + String(sec).padStart(2, "0")
}

function formatBoostTime(x) {
    const total = Math.max(0, Math.floor(x || 0));
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor(total / 60) % 60;
    const seconds = total % 60;
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function formatPlayTime(x) {
    const total = Math.max(0, Math.floor(x || 0));
    const days = Math.floor(total / 86400);
    return `${days} days, ${formatBoostTime(total - days * 86400)}`;
}

function updateText() {
    if (game.inSkillTree) return;
    updateWeatherBoosts();
    const ropStats = updateROPBonuses();
    const ropDisplayMultiplier = game.ropMoneyMultiplier.times(100).floor();
    if (!(game.ropDisplayedMultiplier instanceof Decimal) || !game.ropDisplayedMultiplier.eq(ropDisplayMultiplier)) {
        game.ropDisplayedMultiplier = ropDisplayMultiplier;
        updateRarityList();
    }
    const rebirthAnimationToggle = document.getElementById("rebirthAnimationToggle");
    const tierAnimationToggle = document.getElementById("tierAnimationToggle");
    if (rebirthAnimationToggle) rebirthAnimationToggle.checked = game.rebirthAnimationEnabled !== false;
    if (tierAnimationToggle) tierAnimationToggle.checked = game.tierAnimationEnabled !== false;
    document.getElementById('money').innerText = "Money: $" + format(game.money);
    let moneyMult = game.moneyMultiplier.times(game.boostTimes[0] ? 2 : 1).times(game.weatherMoney).times(game.ropMoneyMultiplier)
    if (game.mechanicsUnlocked>=3) moneyMult = moneyMult.times(1.06**game.highestRarity)
    if (game.tiers >= 1) {
        moneyMult = moneyMult.times(1.07 ** getSTUpAmt("MN-1"))
    }
    moneyMult = moneyMult.times(game.weatherMult[1] * game.weatherGainMult.money);
    document.getElementById("multiplier").innerText = "Total Money multiplier: x" + format(moneyMult,2);
    let diamondMult = 1
    if (game.difficulty === "baby") {
        diamondMult = 2
    }
    if (game.difficulty === "extreme") {
        diamondMult = 0.5
    }
    diamondMult *= getRebirthDiamondMultiplier(game.rebirths);
    diamondMult *= (1.05 ** getSTUpAmt("MN-3")) * game.weatherMult[2] * game.weatherGainMult.diamonds
    game.diamondMult = diamondMult
    document.getElementById("diamondMult").innerText = "Total Diamond multiplier: x" + format(diamondMult,2);
    
    applyTargetBaseLuck();
    updateTargetRarityStatus();
    game.totalLuck = game.baseLuck.times(game.boostTimes[1] ? 2 : 1).times(game.diamondLuck);
    if (game.tiers >= 1) {
        game.totalLuck = game.totalLuck.times(1.1 ** getSTUpAmt("MN-2"))
        game.totalLuck = game.totalLuck.times(1.3 ** getSTUpAmt("MN-5"))
    }
    game.totalLuck = game.totalLuck.times(game.weatherMult[0] * game.weatherGainMult.luck)
    const luckLog10 = Math.max(2, game.totalLuck.log10().toNumber());
    const RL2eff = 1 + (Math.log2(luckLog10) / 20 * getSTUpAmt("RL-2"));
    if (game.targetRarityId === null && game.totalLuck.lt(game.bestLuck)) {
        if (game.totalLuck.times(RL2eff).lt(game.bestLuck)) {
            game.totalLuck = game.totalLuck.times(RL2eff)
        } else if (game.totalLuck.times(RL2eff).gt(game.bestLuck)) {
            game.totalLuck = game.bestLuck
        }
    }
    if (game.bestLuck.lt(game.totalLuck)) {
        game.bestLuck = game.totalLuck
    }
    document.getElementById("luck").innerText = "Total Luck: x" + format(game.totalLuck, 2);
    
    document.getElementById('diamonds').innerText = "Diamonds: " + format(Math.floor(game.diamonds));
    const effectiveDiamondChance = game.diamondChance * game.weatherGainMult.diamondChance;
    document.getElementById('diamondChance').innerText = "Diamond chance: " + format(effectiveDiamondChance*100, 2) + "%";
    document.getElementById("orbCapText").innerText = "Base Spawn Cap: " + currentOrbs + " / " + game.spawnCap + " (Any Spawner)";
    document.getElementById("SUPERorbCapText").innerText = "Super Spawn Cap: " + currentOrbsSuper + " / " + game.superSpawnCap + " (Only Spawners 5+)";
    const requestedLuckSpawner = Number.isInteger(game.rarityIndexSpawner) ? game.rarityIndexSpawner : 1;
    const luckSourceSpawner = requestedLuckSpawner >= 0 && requestedLuckSpawner <= game.spawnersUnlocked ? requestedLuckSpawner : 1;
    const luckSourceValue = getRarityLuckForSpawner(luckSourceSpawner);
    const luckSourceLabel = luckSourceSpawner === 0 ? "Base Luck" : `Spawner ${luckSourceSpawner}`;
    for (let i=0; i<=6; i++) {
        document.getElementsByClassName("spawnerInterval")[i].innerText = "Spawn interval: " + (game.spawnIntervals[i]/1000).toFixed(3) + "s";
        const effectiveSpawnerLuck = getRarityLuckForSpawner(i + 1);
        const relativeLuck = effectiveSpawnerLuck.div(luckSourceValue);
        document.getElementsByClassName("spawnerLuck")[i].innerText = "Spawner Luck: x" + format(effectiveSpawnerLuck, 2) + " | x" + format(relativeLuck, 2) + " vs " + luckSourceLabel;
    }
    updateRarityIndexSource();
    let norm = "Rebirthing will reset your money, upgrades and boost times! It will also reset 10% of your diamonds."
    let norming = "You have rebirthed " + format(game.rebirths) + " times\nRebirth luck multiplier: x" + format(Decimal.pow(2, game.rebirths))
    if (game.tiers >= 1) {
        if (game.rebirths >= 80) {
            document.getElementById('rebirthDesc').innerHTML = norm + `<br>Rebirth Diamond multiplier: x${format(getRebirthDiamondMultiplier(game.rebirths), 3)} (compounds by 1% per Rebirth from 60).<br>After ${Math.max(120, game.rebirths+1)} Rebirths, unlock a new feature (v0.8) ?????.`
        } else if (game.rebirths >= 60) {
            document.getElementById('rebirthDesc').innerHTML = norm + `<br>Rebirth Diamond multiplier: x${format(getRebirthDiamondMultiplier(game.rebirths), 3)} (compounds by 1% per Rebirth).`
        } else if (game.rebirths >= 30) {
            document.getElementById('rebirthDesc').innerHTML = norm + `<br>Rebirth Diamond multiplier: x${format(getRebirthDiamondMultiplier(game.rebirths), 3)} (compounds by 1% per Rebirth from 60).`
        } else if (game.rebirths >= 20) {
            document.getElementById('rebirthDesc').innerHTML = norm + "<br>After 30 Rebirths, Rebirths give a Diamond multiplier."
        } else {
            document.getElementById('rebirthDesc').innerHTML = norm + "<br>At 20 Rebirths, unlock a new Luck upgrade that costs Diamonds."
        }
    } else {
        document.getElementById('rebirthDesc').innerHTML = game.rebirths >= 30
            ? norm + `<br>Rebirth Diamond multiplier: x${format(getRebirthDiamondMultiplier(game.rebirths), 3)} (compounds by 1% per Rebirth from 60).`
            : norm + "<br>At 30 Rebirths, Rebirths start giving a Diamond multiplier."
    }
    if (game.tiers >= 2 && game.rebirths >= 80) {
        const rebirthAPMultiplier = getRebirthAutomationPointMultiplier(game.rebirths);
        document.getElementById('rebirthDesc').innerHTML += game.rebirths >= 100
            ? `<br>Rebirth AP multiplier: x${format(rebirthAPMultiplier, 2)} (increases by x0.05 per Rebirth).`
            : "<br>At 100 Rebirths, AP gains start at x1 and increase by x0.05 per Rebirth.";
    }
    if (game.rebirths >= 30) {
        document.getElementById('rebirthText').innerText = norming + "\nRebirth Diamond multiplier: x" + format(getRebirthDiamondMultiplier(game.rebirths), 3)
    } else {
        document.getElementById('rebirthText').innerText = norming
    }
    updateWeatherStats();
    let tierdesc = `Your Tier is ${game.tiers} >> ${game.tiers+1}<br>Tier Luck Multiplier x${3**game.tiers} >> x${3**(game.tiers+1)}<br>Tier Money Multiplier x${2**game.tiers} >> x${2**(game.tiers+1)}<br>Tier Diamond Increase: +${15*game.tiers}% >> +${15*(game.tiers+1)}%<br>Extra Spawn Cap: +${10*game.tiers} >> +${10*(game.tiers+1)}`
    if (game.tiers >= maxTier) {
        tierdesc = `Your Tier is ${game.tiers} (MAXED)<br>Tier Luck Multiplier x${3**game.tiers} (MAXED)<br>Tier Money Multiplier x${2**game.tiers} (MAXED)<br>Tier Diamond Increase: +${15*game.tiers}% (MAXED)<br>Extra Spawn Cap: +${10*game.tiers} (MAXED)`
    }
    document.getElementById('tierText').innerHTML = tierdesc
    document.getElementById('tierQpRespecInfo').textContent = `Each Tier grants one free QP respec to reset all QP upgrades. Available: ${game.qpRespecsAvailable || 0}.`;
    const weatherOrbChance = Math.min(1, game.diamondChance * game.weatherGainMult.diamondChance * game.weatherChance);
    document.getElementById('weatherText').innerHTML = `You have ${format(game.weatherpts)} Weather Points (WP) (+1/orb; affected by variants)<br>Weather Orb chance: 1 in ${format(1 / weatherOrbChance, 2)} orbs (${format(weatherOrbChance * 100, 4)}%)<br>Weather roll luck: x${format(game.weatherLuckMultiplier, 2)} (changes weather rarity chances)`
    updateWeatherLuckUpgradeUI();
    document.getElementById('WPText').innerHTML = `You have ${format(game.weatherPower)} Weather Power (WPower)<br>WPower increases the chance to replace a Diamond with a Weather Orb by ${format(10*(Math.log2(game.weatherPower+1)), 3)}% and Super Spawn Cap by ${Math.floor(Math.log(game.weatherPower+1)/Math.log(3)*2)}`
    updatePassiveWeatherUI();
    document.getElementById('automationptsText').innerHTML = `You have ${format(game.automationpts)} Automation Points (AP)`
    updateAutomationUI();
    document.getElementById('WBoost').innerHTML = `Weather boost: x${format(game.weatherMult[0],2)} Luck, x${format(game.weatherMult[1],2)} Money, x${format(game.weatherMult[2],2)} Diamonds`
    const ropStatsText = document.getElementById("ropStatsText");
    if (ropStatsText) ropStatsText.textContent = `Rarity Obtained Points (ROP): ${formatROP(ropStats.ropValue)} · Money x${format(game.ropMoneyMultiplier, 2)} · +${format(ropStats.bonusTP)} TP`;

    if (getSTUpAmt("BST-1")) {
        game.boostData[2].baseCost = 100, game.boostData[4].baseCost = 100
        game.boostData[1].increment = 12, game.boostData[3].increment = 12
        game.boostData[2].increment = 80, game.boostData[4].increment = 80
    }
    if (getSTUpAmt("BST-2")) {
        game.boostData[5].baseCost = 250, game.boostData[5].increment = 50
    }
    if (document.getElementById("SWChance").checked) {
        ttT = ""
        for (let i=0; i<=game.weatherUnlocked-1; i++) {
            ttT += "<span style='color: " + weatherColours[i] + "'>" + weatherNames[i] + "</span>: " + format(game.weatherChances[i]*100, 2) + "% Chance"
            if (!game.weatherDuration || game.weatherDuration[i] == 0) {
                ttT += " (Not Activated)"
            } else {
                ttT += " (" + game.weatherDuration[i] + " seconds left)"
            }
            ttT += "<br>On roll, weather duration increases by "+ (weatherEff[i][3]+(10 * getSTUpAmt("BST-5"))) + " seconds"
            // Check for any effects
            if (weatherEff[i][0] > 0 || weatherEff[i][1] > 0 || weatherEff[i][2] > 0) {
                 ttT += " <br>Effect:"
                 if (weatherEff[i][0] > 0) ttT += " +x" + weatherEff[i][0] + " Luck";
                 if (weatherEff[i][1] > 0) ttT += " +x" + weatherEff[i][1] + " Money";
                 if (weatherEff[i][2] > 0) ttT += " +x" + weatherEff[i][2] + " Diamonds";
            }
            ttT += "<br><br>"
        }
        document.getElementById("weatherDTText").innerHTML = ttT
    } else {
        document.getElementById("weatherDTText").innerHTML = ""
    }
    setUpgradeButtonHTML(document.getElementById("spawner4"), `Buy spawner 4<br>Costs $${format(1e9)}`)
    setUpgradeButtonHTML(document.getElementById("spawner5"), `Buy spawner 5<br>Costs $${format(1e15)}`)
}
updateText()
// updateText applies saved skill-tree cost modifiers; refresh the labels once
// afterward so the displayed boost prices match the prices used to buy them.
updateBoostButtons()
setInterval(updateText, 100);

function updateBoostsandData() {
    if (game.inSkillTree) return;
    if (game.boostTimes[0] > 0) game.boostTimes[0]--
    if (game.boostTimes[1] > 0) game.boostTimes[1]--
    if (game.boostTimes[2] > 0) game.boostTimes[2]--
    
    // Each weather activation has its own one-minute timer and boost stack.
    updateWeatherTimers();
    updatePassiveWeather();
    // Weather Roll Cooldown
    if (game.weatherRollCooldown > 0) game.weatherRollCooldown--;
    updateWeatherBoosts()

    game.timePlayed ++
    game.timeSpentinTier ++
    game.timeSpentinReb ++
    if (game.boostTimes[0] == 0) {
        document.getElementById("moneyBoostText").style.color = "#bbb"
        document.getElementById("moneyBoostText").innerText = "2x money gain - 0:00:00 (Inactive)"
    }
    else {
        document.getElementById("moneyBoostText").style.color = "#8f8"
        document.getElementById("moneyBoostText").innerText = "2x money gain - " + formatBoostTime(game.boostTimes[0])
    }
    if (game.boostTimes[1] == 0) {
        document.getElementById("luckBoostText").style.color = "#bbb"
        document.getElementById("luckBoostText").innerText = "2x luck - 0:00:00 (Inactive)"
        updateRarityList()
    }
    else {
        document.getElementById("luckBoostText").style.color = "#8f8"
        document.getElementById("luckBoostText").innerText = "2x luck - " + formatBoostTime(game.boostTimes[1])
    }
    let prior = ""
    if ((getSTUpAmt("BST-3")) > 1) prior = "[ENHANCED] "

    if (game.boostTimes[3] > 0) {
        game.boostTimes[3]--
        if (game.boostTimes[3] == 0) {
            document.getElementById("ruoBoostText").style.color = "#bbb"
            document.getElementById("ruoBoostText").innerText = `${prior}Obstacle Remover - 0:00:00 (Inactive)`
            buildBoard();
        } else if (game.boostTimes[3] == 20) {
            // Active phase ends, obstacles return
            document.getElementById("ruoBoostText").style.color = "#f88" // Red for cooldown
            document.getElementById("ruoBoostText").innerText = `${prior}Obstacle Remover - 0:20 (cooldown)`
            buildBoard();
        } else if (game.boostTimes[3] > 20) {
            document.getElementById("ruoBoostText").style.color = "#8f8"
            let activeTime = game.boostTimes[3] - 20;
            document.getElementById("ruoBoostText").innerText = prior + "Obstacle Remover - " + formatBoostTime(activeTime)
        } else {
            // Cooldown phase
            document.getElementById("ruoBoostText").style.color = "#f88"
            document.getElementById("ruoBoostText").innerText = prior + "Obstacle Remover - " + formatBoostTime(game.boostTimes[3]) + " (cooldown)"
        }
    } else {
        document.getElementById("ruoBoostText").style.color = "#bbb"
        document.getElementById("ruoBoostText").innerText = `${prior}Obstacle Remover - 0:00:00 (Inactive)`
    }
    document.getElementById("dupeBoostText").innerText = "Duplicate cooldown: " + formatBoostTime(game.boostTimes[2])
}
updateBoostsandData()
setInterval(updateBoostsandData, 1000);
setInterval(updateAutomationAndData, 100);
setInterval(updateRarityList, 200);
setInterval(updateAllUpgradeText, 1000);

function updateWeatherBoosts() {
    const boosts = { luck: 0, money: 0, diamonds: 0 };
    const gains = { allStats: 1, money: 1, diamonds: 1, diamondChance: 1, weatherPoints: 1, weatherPower: 1, automationPoints: 1, obtained: 1, luck: 1 };

    for (let i = 0; i < game.weatherStacks.length; i++) {
        const activeStacks = game.weatherStacks[i].filter(stack => stack.remaining > 0).length;
        boosts.luck += weatherEff[i][0] * activeStacks;
        boosts.money += weatherEff[i][1] * activeStacks;
        boosts.diamonds += weatherEff[i][2] * activeStacks;
    }

    for (let i = 0; i < game.passiveWeatherStacks.length; i++) {
        const activeStacks = game.passiveWeatherStacks[i].filter(stack => stack.remaining > 0).length;
        if (!activeStacks) continue;
        const effect = passiveWeatherEffects[i];
        gains.allStats *= (effect.allStatsMult || 1) ** activeStacks;
        gains.luck *= (effect.luckMult || 1) ** activeStacks;
        gains.money *= (effect.moneyMult || 1) ** activeStacks;
        gains.diamonds *= (effect.diamondGainMult || 1) ** activeStacks;
        gains.diamondChance *= (effect.diamondChanceMult || 1) ** activeStacks;
        gains.weatherPoints *= (effect.weatherPointMult || 1) ** activeStacks;
        gains.weatherPower *= (effect.weatherPowerMult || 1) ** activeStacks;
        gains.automationPoints *= (effect.apMult || 1) ** activeStacks;
        gains.obtained *= (effect.obtainedMult || 1) ** activeStacks;
    }
    game.weatherMult = [1 + boosts.luck, 1 + boosts.money, 1 + boosts.diamonds];
    gains.luck *= gains.allStats;
    gains.money *= gains.allStats;
    gains.diamonds *= gains.allStats;
    gains.diamondChance *= gains.allStats;
    gains.weatherPoints *= gains.allStats;
    gains.weatherPower *= gains.allStats;
    gains.automationPoints *= gains.allStats;
    game.weatherGainMult = gains;
}

function addWeatherStack(weatherIndex) {
    if (!game.weatherStacks) game.weatherStacks = Array.from({length: 10}, () => []);
    const duration = (weatherEff[weatherIndex]?.[3] || 60) + 10 * getSTUpAmt("BST-5");
    game.weatherStacks[weatherIndex].push({ remaining: duration });
    game.weatherDuration[weatherIndex] = Math.max(game.weatherDuration[weatherIndex] || 0, duration);
    updateWeatherBoosts();
}

function addPassiveWeatherStack(weatherIndex) {
    if (!game.passiveWeatherStacks) game.passiveWeatherStacks = Array.from({length: passiveWeatherNames.length}, () => []);
    game.passiveWeatherStacks[weatherIndex].push({ remaining: 60 });
    updateWeatherBoosts();
}

function updateWeatherTimers() {
    if (!game.weatherStacks) {
        game.weatherStacks = Array.from({length: 10}, (_, index) => {
            const remaining = Number(game.weatherDuration?.[index]) || 0;
            return remaining > 0 ? [{ remaining }] : [];
        });
    }
    for (let i = 0; i < game.weatherStacks.length; i++) {
        game.weatherStacks[i] = game.weatherStacks[i]
            .map(stack => ({ remaining: Math.max(0, (Number(stack.remaining) || 0) - 1) }))
            .filter(stack => stack.remaining > 0);
        game.weatherDuration[i] = game.weatherStacks[i].reduce((max, stack) => Math.max(max, stack.remaining), 0);
    }
    for (let i = 0; i < game.passiveWeatherStacks.length; i++) {
        game.passiveWeatherStacks[i] = game.passiveWeatherStacks[i]
            .map(stack => ({ remaining: Math.max(0, (Number(stack.remaining) || 0) - 1) }))
            .filter(stack => stack.remaining > 0);
    }
    updateWeatherBoosts();
}

function rollWeatherIndex() {
    updateWeatherChance();
    const roll = Math.random();
    let cumulative = 0;
    for (let i = 0; i < game.weatherUnlocked; i++) {
        cumulative += game.weatherChances[i];
        if (roll < cumulative) return i;
    }
    return Math.max(0, game.weatherUnlocked - 1);
}

function updatePassiveWeather() {
    if (game.passiveWeatherCooldown > 0) game.passiveWeatherCooldown--;
    if (game.passiveWeatherCooldown > 0) return;

    const weatherIndex = rollPassiveWeatherIndex();
    addPassiveWeatherStack(weatherIndex);
    game.weatherRolled++;
    game.passiveWeatherRollsThisTier++;
    game.passiveWeatherCooldown = game.passiveWeatherRollsThisTier < 5 ? 180 : 300;
    updatePassiveWeatherUI();
    updateText();
}

function rollPassiveWeatherIndex() {
    const roll = Math.random() * 100;
    let cumulative = 0;
    for (let i = 0; i < passiveWeatherChances.length; i++) {
        cumulative += passiveWeatherChances[i];
        if (roll < cumulative) return i;
    }
    return passiveWeatherChances.length - 1;
}

function updatePassiveWeatherUI() {
    const cooldown = document.getElementById("passiveWeatherCooldown");
    if (!cooldown) return;
    const period = game.passiveWeatherRollsThisTier < 5 ? 180 : 300;
    const remaining = Math.max(0, game.passiveWeatherCooldown || 0);
    const cooldownText = `Next roll in ${formatBoostTime(remaining)} · every ${period / 60} min`;
    if (cooldown.textContent !== cooldownText) cooldown.textContent = cooldownText;

    const activeContainer = document.getElementById("passiveWeatherActive");
    if (!activeContainer) return;
    const active = [];
    for (let i = 0; i < game.passiveWeatherStacks.length; i++) {
        const stacks = game.passiveWeatherStacks[i].filter(stack => stack.remaining > 0);
        if (!stacks.length) continue;
        const nextExpiry = Math.min(...stacks.map(stack => stack.remaining));
        active.push(`<span class="passiveWeatherItem" style="--weather-color:${passiveWeatherColours[i]}"><b>${passiveWeatherNames[i]}</b> ${format(passiveWeatherChances[i], 2)}% · ${formatBoostTime(nextExpiry)}${stacks.length > 1 ? ` · ×${stacks.length}` : ""}</span>`);
    }
    const activeText = active.length ? active.join(" · ") : "None";
    if (activeContainer.innerHTML !== activeText) activeContainer.innerHTML = activeText;
    const multipliers = [
        ["Luck", game.weatherMult[0] * game.weatherGainMult.luck],
        ["Money", game.weatherMult[1] * game.weatherGainMult.money],
        ["Diamonds", game.weatherMult[2] * game.weatherGainMult.diamonds],
        ["Diamond Chance", game.weatherGainMult.diamondChance],
        ["WP", game.weatherGainMult.weatherPoints], ["WPower", game.weatherGainMult.weatherPower],
        ["AP", game.weatherGainMult.automationPoints], ["Obtained", game.weatherGainMult.obtained]
    ].filter(([, multiplier]) => multiplier > 1.000001);
    const boostText = multipliers.length
        ? multipliers.map(([label, multiplier]) => `${label} x${format(multiplier, 2)}`).join(" · ") : "None";
    const boostContainer = document.getElementById("passiveWeatherBoost");
    if (boostContainer.textContent !== boostText) boostContainer.textContent = boostText;
}

function updateBaseLuckUpgradeText() {
    const targeted = game.targetRarityId !== null;
    const current = targeted ? asDecimal(game.baseLuckCap, game.baseLuck) : asDecimal(game.baseLuck);
    const label = targeted ? "Increase max base luck" : "Increase base luck";
    setUpgradeButtonHTML(document.getElementById("increaseLuckButton"), `${label}<br>x${format(current, 2)} &gt;&gt; x${format(current.times(1.2), 2)}<br>Costs $${format(game.upgradeCosts[1])}`);
}

function updateAllUpgradeText() {
    setUpgradeButtonHTML(document.getElementById("increaseMultiplierButton"), "Increase money multiplier<br>x" + format(game.moneyMultiplier.times(game.weatherMoney).times(game.ropMoneyMultiplier),2) + " >> x" + format(game.moneyMultiplier.times(1.15).times(game.weatherMoney).times(game.ropMoneyMultiplier),2) + "<br>Costs $" + format(game.upgradeCosts[0]))
    updateBaseLuckUpgradeText()
    setUpgradeButtonHTML(document.getElementById("increaseDiamondChanceButton"), "Increase diamond chance<br>" + format(game.diamondChance*100, 2) + "% >> " + format((game.diamondChance+0.001)*100, 2) + "%<br>Costs $" + format(game.upgradeCosts[2]))
    setUpgradeButtonHTML(document.getElementById("xLuckBODiamondButton"), "Multiply luck further! (Keep on Tier)<br>x" + format(game.diamondLuck,2) + " >> x" + format(game.diamondLuck.times(1.1),2) + "<br>Costs " + format(game.newUpgCosts[0]) + " Diamonds")
    for (let i=1; i<=3; i++) {
        if (game.spawnIntervals[i-1]*0.95 < 100) {
            setUpgradeButtonHTML(document.getElementsByClassName("decreaseIntervalButton")[i-1], "Decrease interval<br>" + (game.spawnIntervals[i-1]/1000).toFixed(3) + "s >> " + "0.100s<br>Costs $" + format(game.upgradeCosts[2+i]))
        } else {
            setUpgradeButtonHTML(document.getElementsByClassName("decreaseIntervalButton")[i-1], "Decrease interval<br>" + (game.spawnIntervals[i-1]/1000).toFixed(3) + "s >> " + (game.spawnIntervals[i-1]/1000*0.95).toFixed(3)  + "s<br>Costs $" + format(game.upgradeCosts[2+i]))
        }
        setUpgradeButtonHTML(document.getElementsByClassName("increaseSpawnerLuckButton")[i-1], "Increase luck<br>x" + format(game.spawnerLuck[i-1],2) + " >> x" + format(game.spawnerLuck[i-1].times(1.1),2) + "<br>Costs $" + format(game.upgradeCosts[5+i]))
    }
    if (getSTUpAmt("RL-5")) {
        nx = "Keep"
    } else {
        nx = "Resets"
    }
    setUpgradeButtonHTML(document.getElementById("WPxMoney"), `Multiply Money! (${nx} on tier)<br>x${format(game.weatherMoney,2)} >> x${format(game.weatherMoney*1.1,2)}<br>Costs ${format(game.weatherUpCosts[2])} WP`)
    for (let i=4; i<=7; i++) {
        if (game.spawnIntervals[i-1]*0.95 < 100) {
            setUpgradeButtonHTML(document.getElementsByClassName("decreaseIntervalButton")[i-1], "Decrease interval<br>" + (game.spawnIntervals[i-1]/1000).toFixed(3) + "s >> " + "0.100s<br>Costs $" + format(game.upgradeCosts[1+2*i]))
        } else {
            setUpgradeButtonHTML(document.getElementsByClassName("decreaseIntervalButton")[i-1], "Decrease interval<br>" + (game.spawnIntervals[i-1]/1000).toFixed(3) + "s >> " + (game.spawnIntervals[i-1]/1000*0.95).toFixed(3)  + "s<br>Costs $" + format(game.upgradeCosts[1+2*i]))
        }
        setUpgradeButtonHTML(document.getElementsByClassName("increaseSpawnerLuckButton")[i-1], "Increase luck<br>x" + format(game.spawnerLuck[i-1],2) + " >> x" + format(game.spawnerLuck[i-1].times(1.1),2) + "<br>Costs $" + format(game.upgradeCosts[2+2*i]))
    }
    if (game.tiers == 0) {
        setUpgradeButtonHTML(document.getElementById('tierButton'), "<b>Tier Up</b><br>Cost: 50 Void Orbs [ID 14]")
    } else if (game.tiers == 1) {
        setUpgradeButtonHTML(document.getElementById('tierButton'), "<b>Tier Up</b><br>Cost: 10 Forsaken Orbs [ID 21]")
    } else if (game.tiers == 2) {
        setUpgradeButtonHTML(document.getElementById('tierButton'), "<b>Tier Up</b><br>Cost: 5 Fusion Orbs [ID 30]")
    } else if (game.tiers == 3) {
        setUpgradeButtonHTML(document.getElementById('tierButton'), "<b>Tier Up</b><br>Cost: 750 Volcano Orbs [ID 38]")
    } else {
        setUpgradeButtonHTML(document.getElementById('tierButton'), "<b>Tier Up</b><br>(Maxed Tier Unlocked)")
    }
    if (game.weatherUnlocked == 10) {
        setUpgradeButtonHTML(document.getElementById("newWeather"), "Unlock a new Weather that is available to be rolled!<br>Currently: " + game.weatherUnlocked + " weathers available to be rolled<br>(Maxed)")
    } else {
        setUpgradeButtonHTML(document.getElementById("newWeather"), "Unlock a new Weather that is available to be rolled!<br>Currently: " + game.weatherUnlocked + " weathers available to be rolled<br>Costs " + format(game.weatherUpCosts[1]) + " WP")
    }
    if (game.weatherRollCooldown > 0) {
        setUpgradeButtonHTML(document.getElementById("rollWeather"), "Cooldown: " + game.weatherRollCooldown + "s")
    } else {
        setUpgradeButtonHTML(document.getElementById("rollWeather"), "Roll for a new Weather<br>Costs " + format(Math.round(game.weatherUpCosts[0])) + " WP")
    }
    setUpgradeButtonHTML(document.getElementById('moneyTP'), "Get 1 TP<br>Costs $" + format(game.extUpgCosts[0]))
    setUpgradeButtonHTML(document.getElementById('diamondTP'), "Get 1 TP<br>Costs " + format(game.extUpgCosts[1]) + " Diamonds")
    setUpgradeButtonHTML(document.getElementById('weatherTP'), "Get 1 TP<br>Requires " + format(game.extUpgCosts[2]) + " Weather rolled")
    setUpgradeButtonHTML(document.getElementById('orbspawnTP'), "Get 1 TP<br>Requires " + format(game.extUpgCosts[3]) + " Orbs Spawned")
    setUpgradeButtonHTML(document.getElementById('maxRarityQP'), "Get 1 QP<br>Requires MaxRarityID " + format(game.QUpgCosts[0]))
}

function updateProgressBars() {
    const container = document.getElementById("gameProgressBars");
    if (!container) return;
    const enabled = game.showProgressBars !== false;
    const showToggle = document.getElementById("showProgressBarsToggle");
    if (showToggle) showToggle.checked = enabled;
    const logToggle = document.getElementById("rebirthProgressLogToggleSettings");
    if (logToggle) logToggle.checked = game.rebirthProgressLogarithmic === true;
    if (!enabled) {
        container.style.display = "none";
        return;
    }

    const currentMoney = asDecimal(game.money).max(0);
    const rebirthRow = document.getElementById("rebirthProgressRow");
    const rebirthUnlocked = game.mechanicsUnlocked >= 1 || game.rebirthUnlocked === true;
    rebirthRow.hidden = !rebirthUnlocked;
    container.style.display = rebirthUnlocked ? "flex" : "none";
    if (rebirthUnlocked) {
        const rebirthCost = new Decimal(game.rebBaseCost).times(Decimal.pow(game.rebScaling, game.rebirths)).div(2 ** getSTUpAmt("MN-5"));
        const rawPercent = rebirthCost.gt(0)
            ? (game.rebirthProgressLogarithmic
                ? currentMoney.add(1).log10().toNumber() / rebirthCost.add(1).log10().toNumber() * 100
                : currentMoney.div(rebirthCost).toNumber() * 100)
            : 100;
        const rebirthPercent = Math.min(100, Math.max(0, rawPercent));
        document.getElementById("rebirthProgressLabel").textContent = `Progress to Rebirth ${format(game.rebirths + 1)}`;
        document.getElementById("rebirthProgressValue").textContent = `$${format(currentMoney)} / $${format(rebirthCost)} · ${rebirthPercent.toFixed(1)}%`;
        document.getElementById("rebirthProgressFill").style.width = `${rebirthPercent}%`;
        document.querySelector(".rebirthProgressTrack").setAttribute("aria-valuenow", rebirthPercent.toFixed(1));
    }

}

function setUpgradeButtonHTML(button, html) {
    if (!button) return;
    if (button.innerHTML !== html) button.innerHTML = html;
}

function awardAutomationPoints(baseAmount) {
    let multiplier = 1;
    while (Math.random() < 0.2) multiplier *= 2;
    const amount = baseAmount * getRebirthAutomationPointMultiplier(game.rebirths) * multiplier * game.weatherGainMult.automationPoints;
    game.automationpts += amount;
    return amount;
}

function updateVisuals() {
    updateProgressBars();
    if (game.money.gte(game.upgradeCosts[0])) {
        document.getElementById("increaseMultiplierButton").style.backgroundImage = "linear-gradient(#9e9, #7c7)";
        document.getElementById("increaseMultiplierButton").style.border = "2px solid #060";
    } else {
        document.getElementById("increaseMultiplierButton").style.backgroundImage = "linear-gradient(#fff, #bbb)";
        document.getElementById("increaseMultiplierButton").style.border = "2px solid #888";
    }
    if (game.money.gte(game.upgradeCosts[1])) {
        document.getElementById("increaseLuckButton").style.backgroundImage = "linear-gradient(#9e9, #7c7)";
        document.getElementById("increaseLuckButton").style.border = "2px solid #060";
    } else {
        document.getElementById("increaseLuckButton").style.backgroundImage = "linear-gradient(#fff, #bbb)";
        document.getElementById("increaseLuckButton").style.border = "2px solid #888";
    }
    if (game.money.gte(game.upgradeCosts[2])) {
        document.getElementById("increaseDiamondChanceButton").style.backgroundImage = "linear-gradient(#9e9, #7c7)";
        document.getElementById("increaseDiamondChanceButton").style.border = "2px solid #060";
    } else {
        document.getElementById("increaseDiamondChanceButton").style.backgroundImage = "linear-gradient(#fff, #bbb)";
        document.getElementById("increaseDiamondChanceButton").style.border = "2px solid #888";
    }
    for (let i=1; i<=3; i++) {
        if ((game.money.gte(game.upgradeCosts[2+i])) && (game.spawnIntervals[i-1] > 100)) {
            document.getElementsByClassName("decreaseIntervalButton")[i-1].style.backgroundImage = "linear-gradient(#9e9, #7c7)";
            document.getElementsByClassName("decreaseIntervalButton")[i-1].style.border = "2px solid #060";
        } else {
            document.getElementsByClassName("decreaseIntervalButton")[i-1].style.backgroundImage = "linear-gradient(#fff, #bbb)";
            document.getElementsByClassName("decreaseIntervalButton")[i-1].style.border = "2px solid #888";
        }
        if (game.money.gte(game.upgradeCosts[5+i])) {
            document.getElementsByClassName("increaseSpawnerLuckButton")[i-1].style.backgroundImage = "linear-gradient(#9e9, #7c7)";
            document.getElementsByClassName("increaseSpawnerLuckButton")[i-1].style.border = "2px solid #060";
        } else {
            document.getElementsByClassName("increaseSpawnerLuckButton")[i-1].style.backgroundImage = "linear-gradient(#fff, #bbb)";
            document.getElementsByClassName("increaseSpawnerLuckButton")[i-1].style.border = "2px solid #888";
        }
    }
    for (let i=4; i<=7; i++) {
        if ((game.money.gte(game.upgradeCosts[1+2*i])) && (game.spawnIntervals[i-1] > 100)) {
            document.getElementsByClassName("decreaseIntervalButton")[i-1].style.backgroundImage = "linear-gradient(#9e9, #7c7)";
            document.getElementsByClassName("decreaseIntervalButton")[i-1].style.border = "2px solid #060";
        } else {
            document.getElementsByClassName("decreaseIntervalButton")[i-1].style.backgroundImage = "linear-gradient(#fff, #bbb)";
            document.getElementsByClassName("decreaseIntervalButton")[i-1].style.border = "2px solid #888";
        }
        if (game.money.gte(game.upgradeCosts[2+2*i])) {
            document.getElementsByClassName("increaseSpawnerLuckButton")[i-1].style.backgroundImage = "linear-gradient(#9e9, #7c7)";
            document.getElementsByClassName("increaseSpawnerLuckButton")[i-1].style.border = "2px solid #060";
        } else {
            document.getElementsByClassName("increaseSpawnerLuckButton")[i-1].style.backgroundImage = "linear-gradient(#fff, #bbb)";
            document.getElementsByClassName("increaseSpawnerLuckButton")[i-1].style.border = "2px solid #888";
        }
    }
    if (game.diamonds >= game.newUpgCosts[0]) {
        document.getElementById("xLuckBODiamondButton").style.backgroundImage = "linear-gradient(#9e9, #7c7)";
        document.getElementById("xLuckBODiamondButton").style.border = "2px solid #060";
    } else {
        document.getElementById("xLuckBODiamondButton").style.backgroundImage = "linear-gradient(#fff, #bbb)";
        document.getElementById("xLuckBODiamondButton").style.border = "2px solid #888";
    }
    if (game.diamonds >= game.extUpgCosts[1]) {
        document.getElementById("diamondTP").style.backgroundImage = "linear-gradient(#9e9, #7c7)";
        document.getElementById("diamondTP").style.border = "2px solid #060";
    } else {
        document.getElementById("diamondTP").style.backgroundImage = "linear-gradient(#fff, #bbb)";
        document.getElementById("diamondTP").style.border = "2px solid #888";
    }
    if (game.money.gte(game.extUpgCosts[0])) {
        document.getElementById("moneyTP").style.backgroundImage = "linear-gradient(#9e9, #7c7)";
        document.getElementById("moneyTP").style.border = "2px solid #060";
    } else {
        document.getElementById("moneyTP").style.backgroundImage = "linear-gradient(#fff, #bbb)";
        document.getElementById("moneyTP").style.border = "2px solid #888";
    }
    if (game.weatherRolled >= game.extUpgCosts[2]) {
        document.getElementById("weatherTP").style.backgroundImage = "linear-gradient(#9e9, #7c7)";
        document.getElementById("weatherTP").style.border = "2px solid #060";
    } else {
        document.getElementById("weatherTP").style.backgroundImage = "linear-gradient(#fff, #bbb)";
        document.getElementById("weatherTP").style.border = "2px solid #888";
    }
    if (game.ttlOrbSpawn.gte(game.extUpgCosts[3])) {
        document.getElementById("orbspawnTP").style.backgroundImage = "linear-gradient(#9e9, #7c7)";
        document.getElementById("orbspawnTP").style.border = "2px solid #060";
    } else {
        document.getElementById("orbspawnTP").style.backgroundImage = "linear-gradient(#fff, #bbb)";
        document.getElementById("orbspawnTP").style.border = "2px solid #888";
    }
    if (game.highestRarity >= game.QUpgCosts[0]) {
        document.getElementById("maxRarityQP").style.backgroundImage = "linear-gradient(#9e9, #7c7)";
        document.getElementById("maxRarityQP").style.border = "2px solid #060";
    } else {
        document.getElementById("maxRarityQP").style.backgroundImage = "linear-gradient(#fff, #bbb)";
        document.getElementById("maxRarityQP").style.border = "2px solid #888";
    }
    if (game.weatherRollCooldown > 0) {
        document.getElementById("rollWeather").style.backgroundImage = "linear-gradient(#888, #555)";
        document.getElementById("rollWeather").style.border = "2px solid #444";
        document.getElementById("rollWeather").style.cursor = "not-allowed";
    } else if (game.weatherpts >= Math.round(game.weatherUpCosts[0])) {
        document.getElementById("rollWeather").style.backgroundImage = "linear-gradient(#9e9, #7c7)";
        document.getElementById("rollWeather").style.border = "2px solid #060";
        document.getElementById("rollWeather").style.cursor = "pointer";
    } else {
        document.getElementById("rollWeather").style.backgroundImage = "linear-gradient(#fff, #bbb)";
        document.getElementById("rollWeather").style.border = "2px solid #888";
        document.getElementById("rollWeather").style.cursor = "default";
    }
    if (game.weatherpts >= game.weatherUpCosts[1] && game.weatherUnlocked < 10) {
        document.getElementById("newWeather").style.backgroundImage = "linear-gradient(#9e9, #7c7)";
        document.getElementById("newWeather").style.border = "2px solid #060";
    } else {
        document.getElementById("newWeather").style.backgroundImage = "linear-gradient(#fff, #bbb)";
        document.getElementById("newWeather").style.border = "2px solid #888";
    }
    if (game.weatherpts >= game.weatherUpCosts[2]) {
        document.getElementById("WPxMoney").style.backgroundImage = "linear-gradient(#9e9, #7c7)";
        document.getElementById("WPxMoney").style.border = "2px solid #060";
    } else {
        document.getElementById("WPxMoney").style.backgroundImage = "linear-gradient(#fff, #bbb)";
        document.getElementById("WPxMoney").style.border = "2px solid #888";
    }
    if (canAffordTier()) {
        document.getElementById("tierButton").style.backgroundImage = "linear-gradient(#9e9, rgba(218, 178, 0, 1))";
        document.getElementById("tierButton").style.border = "2px solid rgba(161, 124, 0, 1)";
    } else {
        document.getElementById("tierButton").style.backgroundImage = "linear-gradient(#fff, #bbb)";
        document.getElementById("tierButton").style.border = "2px solid #888";
    }

    // Auto-unlock 6 and 7 if skills are met
    if (game.spawnersUnlocked == 5 && getSTUpAmt("SPW-1") >= 1) {
        game.spawnersUnlocked = 6;
        updateText();
    }
    if (game.spawnersUnlocked == 6 && getSTUpAmt("SPW-1") >= 2) {
        game.spawnersUnlocked = 7;
        updateText();
    }

    for (let i = 1; i <= 7; i++) {
        const tab = document.getElementsByClassName("spawnerTab")[i-1];
        const buyBtn = (i > 1) ? document.getElementsByClassName("spawnerTabBuyButton")[i-2] : null;
        let isUnlocked = (game.spawnersUnlocked >= i);
        if (isUnlocked) {
            if (tab) tab.style.display = "block";
            if (buyBtn) buyBtn.style.display = "none";
        } else {
            if (tab) tab.style.display = "none";
            if (buyBtn) {
                let canShow = (game.spawnersUnlocked == i - 1);
                buyBtn.style.display = canShow ? "block" : "none";
            }
        }
    }

    let rarUnl = "You unlocked " + game.highestRarity + " Rarities."
    if (game.mechanicsUnlocked >= 3) {
        rarUnl = rarUnl + " Total rarities unlocked boost Money by " + (1.06**game.highestRarity).toFixed(2) + "x"
    }
    document.getElementById("raritiesUnlocked").innerText = rarUnl
    
    if (game.tiers >= 1) {
        document.getElementById("skillTreeToggle").style.display = "inline-block"
    } else {
        document.getElementById("skillTreeToggle").style.display = "none"
    }
    if (game.mechanicsUnlocked >= 5) {
        document.getElementById("TPup").style.display = "inline-block"
    } else {
        document.getElementById("TPup").style.display = "none"
    }
    document.getElementById("TPdisplay").innerText = "Current TP: " + game.currentTP + "/" + game.maxTP;
    
    if (game.maxTP < 7) {
        document.querySelector("#unlockMWTGTP").classList.remove('hidden');
        document.querySelector("#weatherTP").classList.add('hidden');
        document.querySelector("#orbspawnTP").classList.add('hidden');
        document.querySelector("#maxRarityQP").classList.add('hidden');
    } else if (game.maxTP < 12) {
        document.querySelector("#unlockMWTGTP").innerHTML = "Get 12 Max TP to unlock another way to gain TP!"
        document.querySelector("#unlockMWTGTP").classList.remove('hidden');
        document.querySelector("#weatherTP").classList.remove('hidden');
        document.querySelector("#orbspawnTP").classList.add('hidden');
        document.querySelector("#maxRarityQP").classList.add('hidden');
    } else if (game.maxTP < 15) {
        document.querySelector("#unlockMWTGTP").innerHTML = "Get 15 Max TP to unlock a way to gain QP!";
        document.querySelector("#unlockMWTGTP").classList.remove('hidden');
        document.querySelector("#weatherTP").classList.remove('hidden');
        document.querySelector("#orbspawnTP").classList.remove('hidden');
        document.querySelector("#maxRarityQP").classList.add('hidden');
    } else {
        document.querySelector("#unlockMWTGTP").classList.add('hidden');
        document.querySelector("#weatherTP").classList.remove('hidden');
        document.querySelector("#orbspawnTP").classList.remove('hidden');
        document.querySelector("#maxRarityQP").classList.remove('hidden');
    }
    
    // Sync settings
    document.getElementById("hideInfinityButton").checked = game.hideInfinity;
    document.getElementById("showBaseRarity").checked = game.showBaseRarity;
    document.getElementById("confirmRebirthToggle").checked = game.confirmRebirth !== false;
    document.getElementById("confirmTierToggle").checked = game.confirmTier !== false;
    document.getElementById("autoExitWeatherToggle").checked = game.autoExitWeather === true;
    document.getElementById("showProgressBarsToggle").checked = game.showProgressBars !== false;
    document.getElementById("autoPotion").checked = game.autoPotionEnabled === true;
    document.getElementById("ignoreSpawnerLuckToggle").checked = game.ignoreSpawnerLuck === true;
    updateTargetRarityStatus();
    updateRarityIndexSource();

    // Boosts
    document.getElementById("obstacleRemoverArea").style.display = getSTUpAmt("BST-3") ? "block" : "none";

    // Max Buy Buttons
    const max1 = getSTUpAmt("MAX-1");
    const max2 = getSTUpAmt("MAX-2");
    const max4 = getSTUpAmt("MAX-4");

    document.getElementById("maxBuyButtonsArea").style.display = (max1 || max4) ? "flex" : "none";
    document.getElementById("maxBuyMainButton").style.display = max1 ? "block" : "none";
    document.getElementById("maxBuyAllSpawnersButton").style.display = max4 ? "block" : "none";
    document.getElementById("maxBuyMain+Spawners").style.display = max4 ? "block" : "none";
    
    const maxBuySpawnerBtns = document.getElementsByClassName("maxBuySpawnerButton");
    for (let i = 0; i < maxBuySpawnerBtns.length; i++) {
        let isUnlocked = (game.spawnersUnlocked >= i + 1);
        if (i === 5) isUnlocked = (getSTUpAmt("SPW-1") >= 1);
        if (i === 6) isUnlocked = (getSTUpAmt("SPW-1") >= 2);
        maxBuySpawnerBtns[i].style.display = (max2 && isUnlocked) ? "block" : "none";
    }

    if (game.ORActive == true && game.boostTimes[3] < 20) {
        buildBoard()
        game.ORActive = false
    }

    updateVariantIndex();

    let values = ["x2.0", "x1.0", "x1.5", "x1.0", "x2.0"]
    let colors = ["#8f8", "#ccc", "#bdf", "#ccc", "#8f8"]

    if (game.tiers >= 1) {
        values = ["x1.0", "x1.0", "x5.0", "x1.0", "x1.0"]
        colors = ["#ccc", "#ccc", "#efbf04", "#ccc", "#ccc"]
    }
    if (game.tiers >= 2) {
        values = ["x2.0", "x2.0", "x2.0", "x2.0", "x2.0"]
        colors = ["#8f8", "#8f8", "#8f8", "#8f8", "#8f8"]
    }
    if (game.tiers >= 3) {
        values = ["x2.25", "x1.75", "x2.0", "x1.75", "x2.25"]
        colors = ["#dab1da", "#90d5ff", "#8f8", "#90d5ff", "#dab1da"]
    }
    if (game.tiers >= 4) {
        values = ["x4.0", "x3.0", "x2.0", "x3.0", "x4.0"]
        colors = ["#ff58c5", "#0074bd", "#8f8", "#0074bd", "#ff58c5"]
    }
    values.forEach((v, i) => {
        const el = document.getElementById("mult" + (i + 1))
        if (!el) return
        el.textContent = v
        el.style.color = colors[i]
    })
    
    if (game.tiers == 3) {
        document.getElementById("multLeft").style.display = "block";
        document.getElementById("multRight").style.display = "block";
    } else {
        document.getElementById("multLeft").style.display = "none";
        document.getElementById("multRight").style.display = "none";
    }
    if ((game.rebirths >= 20) && (game.tiers >= 1)) {
        document.getElementById("xLuckBODiamondButton").style.display = "inline-block"
    } else {
        document.getElementById("xLuckBODiamondButton").style.display = "none"
    }
    let timeplayedHTML = `Your Time Played is ${formatPlayTime(game.timePlayed)}<br> Your last Rebirth was ${formatPlayTime(game.timeSpentinReb)} ago<br>You are in Tier ${game.tiers} for ${formatPlayTime(game.timeSpentinTier)}<br>Your best Luck is x${format(game.bestLuck, 2)}<br>Total Orbs Spawned: ${format(game.ttlOrbSpawn)}<br>`
    const criticalRarityTag = game.mostValuableOrb.critical === true ? ` <span style="color:#ff5964;font-weight:700">CRITICAL DROP · 5x MONEY</span>` : "";
    timeplayedHTML += `You have gotten a total of $${format(game.totalMoney)} (since v0.6r update)<br>You have gotten a total of ${format(game.totalDiamonds)} Diamonds (since v0.6r update)<br>Most Valuable Rarity: $${format(game.mostValuableOrb["value"])} (${game.mostValuableOrb["variant"]} ${rarityNames[game.mostValuableOrb["rarity"]-1]} Orb - x${game.mostValuableOrb["slotMulti"]} Slot Multiplier)${criticalRarityTag}<br>`
    if (game.mechanicsUnlocked >= 5) timeplayedHTML += `Total Weather Rolled: ${format(game.weatherRolled)}<br>`
    document.getElementById("extraStatsMPS").innerHTML = `Average Money/sec: $${format(game.moneyAvgRate)}`
    document.getElementById("extraStatsDPS").innerHTML = `Average Diamonds/sec: ${format(game.diamondAvgRate)}`
    document.getElementById("timePlayed").innerHTML = timeplayedHTML
    document.getElementById("notationButton").innerText = "Notation: " + game.numberFormat;
    document.getElementById("autoPotionContainer").style.display = (game.automation.levels[4] >= 1) ? "block" : "none";
    if (game.autoPotionEnabled && game.automation.levels[4] >= 1) {
        if (game.boostTimes[0] == 0) buyMostEfficientPotion(1, 2);
        if (game.boostTimes[1] == 0) buyMostEfficientPotion(3, 4);
    }
    if (!(baseRaritySizes[0]*(100 - (getSTUpAmt("SPW-5")*5))/100 == raritySizes[0])) {
        raritySizes = []
        for (let i=0; i<baseRaritySizes.length; i++) {
            raritySizes.push(baseRaritySizes[i]*(100 - (getSTUpAmt("SPW-5")*5))/100)
        }
    }
    document.getElementById("bulkRebContainer").style.display = (getSTUpAmt("MAX-3") >= 1) ? "block" : "none";

    // Difficulty Select Locking
    if (game.rebirths > 0) {
        document.getElementById("difficultySelect").disabled = true;
        document.getElementById("difficultySelect").title = "Difficulty is locked after Rebirthing";
    } else {
        document.getElementById("difficultySelect").disabled = false;
        document.getElementById("difficultySelect").title = "Choose your difficulty";
    }
    updateTutorial();
    updateTierMilestones();

    if (game.tiers >= 2) {
        document.getElementById("automation").style.display = "inline-block";
    } else {
        document.getElementById("automation").style.display = "none";
    }

    timeLastRarity = game.newraritylog[Object.keys(game.newraritylog).at(-1)]
    if (timeLastRarity == undefined) timeLastRarity = "0:0:0"
    splitted = timeLastRarity.split(":")
    secsThen = formatTime(game.timePlayed - (((Number(splitted[0])*60)+Number(splitted[1]))*60)+Number(splitted[2]))
    
}
updateVisuals()
updateRebirthButton()
initializeTutorial()
setInterval(updateVisuals, 100);
setInterval(updateRebirthButton, 50);

// Updates the Tier Milestones panel based on current tier
function updateTierMilestones() {
    const milestones = [
        {
            id: 1,
            lockedText: "Unlock the Skill Tree",
            unlockedText: "Unlock the Skill Tree"
        },
        {
            id: 2,
            lockedText: "Get Tier 2 to reveal the feature!",
            unlockedText: "Unlock Automation"
        },
        {
            id: 3,
            lockedText: "Get Tier 3 to reveal the feature!",
            unlockedText: "Weather and Diamonds are affected by slot multipliers; BUT x0.5 base WP on gain"
        },
        {
            id: 4,
            lockedText: "Get Tier 4 to reveal the feature!",
            unlockedText: "Add a whole new role of Skill Tree upgrades, AND unlock Deflation (v0.7)"
        }
    ];

    for (const m of milestones) {
        const card = document.getElementById(`milestone-tier${m.id}`);
        const textEl = document.getElementById(`milestone-tier${m.id}-text`);
        if (!card || !textEl) continue;

        const unlocked = game.tiers >= m.id;
        if (unlocked) {
            card.classList.add("milestone-unlocked");
            textEl.textContent = m.unlockedText;
        } else {
            card.classList.remove("milestone-unlocked");
            textEl.textContent = m.lockedText;
        }
    }
}

function tutorialGoalState(step = tutorialSteps[game.tutorialStep]) {
    if (!step || !step.goal) return { current: 1, target: 1, label: "Read, then click Next", complete: true, hasGoal: false };
    const goal = step.goal();
    return { ...goal, current: Math.min(goal.current, goal.target), complete: goal.current >= goal.target, hasGoal: true };
}

function updateTutorial() {
    if (!tutorialInitialized) {
        const next = document.getElementById("tutorialNext");
        const toggle = document.getElementById("tutorialToggle");
        next.addEventListener("click", nextTutorialStep);
        next.addEventListener("pointerdown", startTutorialHold);
        ["pointerup", "pointercancel", "pointerleave"].forEach(eventName => next.addEventListener(eventName, stopTutorialHold));
        toggle.addEventListener("click", toggleTutorial);
        tutorialCollapsed = !!game.tutorialCollapsed;
        tutorialInitialized = true;
    }

    const box = document.getElementById("tutorialBox");
    if (game.tutorialStep >= tutorialSteps.length) {
        box.classList.add("hidden");
        return;
    }
    box.classList.remove("hidden");
    box.classList.toggle("is-collapsed", tutorialCollapsed);
    const step = tutorialSteps[game.tutorialStep];
    const state = tutorialGoalState(step);
    document.getElementById("tutorialStepLabel").textContent = `TUTORIAL  /  ${String(game.tutorialStep + 1).padStart(2, "0")} OF ${tutorialSteps.length}`;
    document.getElementById("tutorialGoalLabel").textContent = `GOAL  ·  ${state.label}`;
    const progressText = state.hasGoal ? `${format(state.current)} / ${format(state.target)} ${state.label}` : "Ready for next step";
    const progressWidth = `${state.hasGoal ? Math.min(100, (state.current / state.target) * 100) : 100}%`;
    document.getElementById("tutorialProgressText").textContent = progressText;
    document.getElementById("tutorialCollapsedProgressText").textContent = progressText;
    document.getElementById("tutorialProgressFill").style.width = progressWidth;
    document.getElementById("tutorialCollapsedProgressFill").style.width = progressWidth;
    const next = document.getElementById("tutorialNext");
    const canAdvance = state.complete && tutorialVisibleChars >= step.text.length;
    next.setAttribute("aria-disabled", String(!canAdvance));
    next.classList.toggle("is-waiting", !canAdvance);
    next.textContent = canAdvance ? (game.tutorialStep === tutorialSteps.length - 1 ? "Finish tutorial" : "Next step") : (state.complete ? "Read the step" : "Complete the goal");
    next.title = state.complete ? "Hold to reveal the text faster" : `Complete: ${state.label}`;
    document.getElementById("tutorialToggle").setAttribute("aria-expanded", String(!tutorialCollapsed));
    document.getElementById("tutorialToggle").textContent = tutorialCollapsed ? "⌃" : "⌄";
    document.getElementById("tutorialToggle").setAttribute("aria-label", tutorialCollapsed ? "Expand tutorial" : "Collapse tutorial");
}

function revealTutorialText() {
    const step = tutorialSteps[game.tutorialStep];
    if (!step) return;
    const content = document.getElementById("tutorialContent");
    if (tutorialVisibleChars < step.text.length) {
        tutorialVisibleChars = Math.min(step.text.length, tutorialVisibleChars + (tutorialIsHeld ? 5 : 1));
        content.textContent = step.text.slice(0, tutorialVisibleChars);
        updateTutorial();
    }
    if (tutorialVisibleChars >= step.text.length && tutorialTypingTimer) {
        clearInterval(tutorialTypingTimer);
        tutorialTypingTimer = null;
        updateTutorial();
    }
}

function startTutorialHold() {
    if (tutorialIsHeld) return;
    tutorialIsHeld = true;
    if (!tutorialTypingTimer) tutorialTypingTimer = setInterval(revealTutorialText, 34);
}

function stopTutorialHold() {
    tutorialIsHeld = false;
}

function toggleTutorial() {
    tutorialCollapsed = !tutorialCollapsed;
    game.tutorialCollapsed = tutorialCollapsed;
    updateTutorial();
}

function nextTutorialStep() {
    const step = tutorialSteps[game.tutorialStep];
    if (!step || !tutorialGoalState(step).complete || tutorialVisibleChars < step.text.length) return;
    game.tutorialStep++;
    if (tutorialTypingTimer) clearInterval(tutorialTypingTimer);
    tutorialTypingTimer = null;
    stopTutorialHold();
    tutorialVisibleChars = 0;
    document.getElementById("tutorialContent").textContent = "";
    if (game.tutorialStep < tutorialSteps.length) tutorialTypingTimer = setInterval(revealTutorialText, 34);
    updateTutorial();
}

function initializeTutorial() {
    if (tutorialTypingTimer) clearInterval(tutorialTypingTimer);
    tutorialTypingTimer = null;
    tutorialVisibleChars = 0;
    if (game.tutorialStep < tutorialSteps.length) {
        document.getElementById("tutorialContent").textContent = "";
        updateTutorial();
        tutorialTypingTimer = setInterval(revealTutorialText, 34);
    } else {
        document.getElementById("tutorialBox").classList.add("hidden");
    }
}

function increaseMultiplier(updateUI = true) {
    if (game.money.gte(game.upgradeCosts[0])) {
        game.money = game.money.sub(game.upgradeCosts[0]);
        game.moneyMultiplier = game.moneyMultiplier.times(1.15);
        game.upgradeCosts[0] = Math.floor(game.upgradeCosts[0]*1.7);
        game.currentUpgrades[0]++;
        if (updateUI) {
            updateText()
            updateVisuals()
        }
        if (updateUI) updateAllUpgradeText()
    }
}

function increaseLuck(updateUI = true) {
    if (game.money.gte(game.upgradeCosts[1])) {
        game.money = game.money.sub(game.upgradeCosts[1]);
        game.baseLuckCap = asDecimal(game.baseLuckCap, game.baseLuck).times(1.2);
        applyTargetBaseLuck();
        game.upgradeCosts[1] *= 2;
        game.currentUpgrades[1]++;
        if (updateUI) {
            updateRarityList()
            updateText()
            updateVisuals()
        }
        if (updateUI) updateBaseLuckUpgradeText()
    }
}

function increaseDiamondChance(updateUI = true) {
    if (game.money.gte(game.upgradeCosts[2])) {
        game.money = game.money.sub(game.upgradeCosts[2]);
        game.diamondChance += 0.001
        game.upgradeCosts[2] *= 5;
        game.currentUpgrades[2]++;
        if (updateUI) {
            updateText()
            updateVisuals()
        }
        if (updateUI) updateAllUpgradeText()
    }
}

function decreaseInterval(x, updateUI = true) {
    if (game.spawnIntervals[x-1] > 100) {
        let ID
        if (x <= 3) {
            ID = 2+x
        } else {
            ID = 1+(2*x)
        }
        if (game.money.gte(game.upgradeCosts[ID])) {
            game.money = game.money.sub(game.upgradeCosts[ID]);
            game.spawnIntervals[x-1] *= 0.95;
            if (game.spawnIntervals[x-1] < 100) game.spawnIntervals[x-1] = 100
            game.upgradeCosts[ID] = Math.floor(game.upgradeCosts[ID]*(2.5+x*0.25));
            game.currentUpgrades[ID]++;
            if (updateUI) {
                updateText()
                updateVisuals()
            }
            if (game.spawnIntervals[x-1]*0.95 < 100) {
                document.getElementsByClassName("decreaseIntervalButton")[x-1].innerHTML = "Decrease interval<br>" + (game.spawnIntervals[x-1]/1000).toFixed(3) + "s >> " + "0.100s<br>Costs $" + format(game.upgradeCosts[ID])
            } else {
                document.getElementsByClassName("decreaseIntervalButton")[x-1].innerHTML = "Decrease interval<br>" + (game.spawnIntervals[x-1]/1000).toFixed(3) + "s >> " + (game.spawnIntervals[x-1]/1000*0.95).toFixed(3)  + "s<br>Costs $" + format(game.upgradeCosts[ID])
            }
        }
    }
}

function increaseSpawnerLuck(x, updateUI = true) {
    let ID
    if (x <= 3) {
        ID = 5+x
    } else {
        ID = 2+2*x
    }
    if (game.money.gte(game.upgradeCosts[ID])) {
        game.money = game.money.sub(game.upgradeCosts[ID]);
        game.spawnerLuck[x-1] = game.spawnerLuck[x-1].times(1.1);
        game.upgradeCosts[ID] = Math.floor(game.upgradeCosts[ID]*4);
        game.currentUpgrades[ID]++;
        if (updateUI) {
            updateRarityList()
            updateText()
            updateVisuals()
        }
        document.getElementsByClassName("increaseSpawnerLuckButton")[x-1].innerHTML = "Increase luck<br>x" + format(game.spawnerLuck[x-1],2) + " >> x" + format(game.spawnerLuck[x-1].times(1.1),2) + "<br>Costs $" + format(game.upgradeCosts[ID])
    }
}

function WPxMoney(updateUI = true) {
    if (game.weatherpts >= game.weatherUpCosts[2]) {
        game.weatherpts -= game.weatherUpCosts[2];
        game.weatherMoney *= 1.1;
        game.weatherUpCosts[2] = Math.round(game.weatherUpCosts[2]*1.5);
        if (updateUI) {
            updateRarityList()
            updateText()
            updateVisuals()
        }
    }
}

function newWeather() {
    if (game.weatherpts >= game.weatherUpCosts[1] && game.weatherUnlocked < 10) {
        game.weatherpts -= game.weatherUpCosts[1];
        game.weatherUnlocked++;
        game.weatherUpCosts[1] = Math.round(game.weatherUpCosts[1]*2);
        document.getElementById("newWeather").innerHTML = "Unlock a new Weather that is available to be rolled!<br>Currently: " + game.weatherUnlocked + " weathers available to be rolled<br>Costs " + format(game.weatherUpCosts[1]) + " WP"
    } else if (game.weatherUnlocked == 10) {
        document.getElementById("newWeather").innerHTML = "Unlock a new Weather that is available to be rolled!<br>Currently: " + game.weatherUnlocked + " weathers available to be rolled<br>(Maxed)"
    }
    updateWeatherChance()
}

function rollWeather(){
    if (game.weatherRollCooldown > 0) return;
    if (game.weatherpts >= Math.round(game.weatherUpCosts[0])) {
        game.weatherpts -= Math.round(game.weatherUpCosts[0]);
        game.weatherUpCosts[0] += 0.2
        game.weatherRollCooldown = 5;
        game.weatherRolled++;

        const overlay = document.createElement("div");
        overlay.id = "weatherOverlay";
        overlay.className = "weatherRollOverlay";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");

        const previousRootOverflow = document.documentElement.style.overflow;
        const previousBodyOverflow = document.body.style.overflow;
        const closeOverlay = () => {
            if (overlay.isConnected) overlay.remove();
            document.documentElement.style.overflow = previousRootOverflow;
            document.body.style.overflow = previousBodyOverflow;
        };
        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
        overlay.addEventListener("wheel", event => event.preventDefault(), { passive: false });
        overlay.addEventListener("touchmove", event => event.preventDefault(), { passive: false });

        const title = document.createElement("h2");
        title.className = "weatherRollTitle";
        title.innerText = "Weather Rolled:";

        const slot = document.createElement("div");
        slot.className = "weatherRollName";
        slot.innerText = "Rolling...";

        const chanceText = document.createElement("p");
        chanceText.className = "weatherRollChance";
        chanceText.hidden = true;

        const effectsText = document.createElement("p");
        effectsText.className = "weatherRollEffects";
        effectsText.hidden = true;

        const closeButton = document.createElement("button");
        closeButton.className = "weatherRollClose";
        closeButton.innerText = "Click to close";
        closeButton.hidden = true;
        closeButton.addEventListener("click", closeOverlay);

        overlay.append(title, slot, chanceText, effectsText, closeButton);
        document.body.appendChild(overlay);

        const animInterval = setInterval(() => {
            const idx = Math.floor(Math.random() * game.weatherUnlocked);
            slot.innerText = weatherNames[idx];
            slot.style.color = weatherColours[idx];
        }, 100);

        setTimeout(() => {
            clearInterval(animInterval);

            const winnerIdx = rollWeatherIndex();

            slot.innerText = weatherNames[winnerIdx];
            slot.style.color = weatherColours[winnerIdx];
            slot.style.transform = "scale(1.5)";

            const effect = weatherEff[winnerIdx];
            const durationAdded = (effect[3] || 60) + 10 * getSTUpAmt("BST-5");
            addWeatherStack(winnerIdx);
            game.weatherPower += 2**winnerIdx * game.weatherGainMult.weatherPower;

            const boosts = [];
            if (effect[0] > 0) boosts.push(`+x${format(effect[0], 2)} Luck`);
            if (effect[1] > 0) boosts.push(`+x${format(effect[1], 2)} Money`);
            if (effect[2] > 0) boosts.push(`+x${format(effect[2], 2)} Diamonds`);
            effectsText.innerText = `${boosts.length ? `Boost added: ${boosts.join(" · ")}` : "No multiplier boost"} · Time added: ${durationAdded}s`;
            chanceText.innerText = `Chance: ${format(game.weatherChances[winnerIdx] * 100, 2)}%`;
            chanceText.hidden = false;
            effectsText.hidden = false;
            closeButton.hidden = game.autoExitWeather === true;

            updateText();
            updateVisuals();

            if (game.autoExitWeather === true) {
                setTimeout(() => {
                    closeOverlay();
                }, 2500);
            }
        }, 2000);
    }
}

function updateWeatherChance() {
    game.weatherChances = Array(10).fill(0);
    game.weatherChances[0] = 1;
    if (game.weatherUnlocked >= 2) {
        game.weatherChances[0] = 0.4
        game.weatherChances[1] = 0.6
    }
    if (game.weatherUnlocked >= 3) {
        game.weatherChances[1] = 0.27
        game.weatherChances[2] = 0.33
    }
    if (game.weatherUnlocked >= 4) {
        game.weatherChances[2] = 0.17
        game.weatherChances[3] = 0.16
    }
    if (game.weatherUnlocked >= 5) {
        game.weatherChances[3] = 0.08
        game.weatherChances[4] = 0.08
    }
    if (game.weatherUnlocked >= 6) {
        game.weatherChances[4] = 0.05
        game.weatherChances[5] = 0.03
    }
    if (game.weatherUnlocked >= 7) {
        game.weatherChances[5] = 0.018
        game.weatherChances[6] = 0.012
    }
    if (game.weatherUnlocked >= 8) {
        game.weatherChances[6] = 0.008
        game.weatherChances[7] = 0.004
    }
    if (game.weatherUnlocked >= 9) {
        game.weatherChances[7] = 0.0025
        game.weatherChances[8] = 0.0015
    }
    if (game.weatherUnlocked >= 10) {
        game.weatherChances[8] = 0.001
        game.weatherChances[9] = 0.0005
    }

    const unlocked = Math.max(1, Math.min(10, game.weatherUnlocked));
    const luck = Math.max(1, Number(game.weatherLuckMultiplier) || 1);
    const weights = game.weatherChances.slice(0, unlocked).map((chance, index) => {
        const rarityScale = unlocked > 1 ? index / (unlocked - 1) : 0;
        return chance * (luck ** rarityScale);
    });
    const weightTotal = weights.reduce((sum, weight) => sum + weight, 0);
    game.weatherChances = Array(10).fill(0);
    weights.forEach((weight, index) => {
        game.weatherChances[index] = weightTotal > 0 ? weight / weightTotal : (index === 0 ? 1 : 0);
    });
}

function buySpawner(num) {
    const spawnerCosts = [0, 0, 1000, 20000, 1e9, 1e15]
    Reqcash = spawnerCosts[num]
    if (game.money.gte(Reqcash) && game.spawnersUnlocked == num-1) {
        game.money = game.money.sub(Reqcash);
        game.spawnersUnlocked = num;
        updateText()
        updateVisuals()
        document.getElementsByClassName("spawnerTab")[num-1].style.display = "block";
        document.getElementsByClassName("spawnerTabBuyButton")[num-2].style.display = "none";
    }
}

let maxBuyMainInProgress = false;

function maxBuyMain() {
    if (maxBuyMainInProgress) return Promise.resolve(false);
    maxBuyMainInProgress = true;
    const button = document.getElementById("maxBuyMainButton");
    const previousLabel = button?.innerHTML;
    const previousDisabled = button?.disabled;
    if (button) {
        button.disabled = true;
        button.textContent = "Buying...";
    }

    return new Promise(resolve => {
        let finished = false;
        const finish = () => {
            if (finished) return;
            finished = true;
            maxBuyMainInProgress = false;
            if (button) {
                button.innerHTML = previousLabel;
                button.disabled = previousDisabled;
            }
            try {
                updateText();
                updateVisuals();
                updateAllUpgradeText();
                updateRarityList();
            } finally {
                resolve(true);
            }
        };

        const buyChunk = () => {
            const startedAt = performance.now();
            try {
                while (performance.now() - startedAt < 4) {
                    // Keep the established priority: Multiplier > Luck > Diamond Chance.
                    if (game.money.gte(game.upgradeCosts[0])) {
                        increaseMultiplier(false);
                    } else if (game.money.gte(game.upgradeCosts[1])) {
                        increaseLuck(false);
                    } else if (game.money.gte(game.upgradeCosts[2])) {
                        increaseDiamondChance(false);
                    } else {
                        finish();
                        return;
                    }
                }
                requestAnimationFrame(buyChunk);
            } catch (error) {
                finish();
                throw error;
            }
        };

        requestAnimationFrame(buyChunk);
    });
}

function maxBuySpawner(x) {
    let boughtAny = true;
    while (boughtAny) {
        boughtAny = false;
        // Interval > Luck
        let intervalCost = (x <= 3) ? game.upgradeCosts[2 + x] : game.upgradeCosts[1 + 2 * x];
        let luckCost = (x <= 3) ? game.upgradeCosts[5 + x] : game.upgradeCosts[2 + 2 * x];

        if (game.money.gte(intervalCost) && game.spawnIntervals[x - 1] > 100) {
            decreaseInterval(x, false);
            boughtAny = true;
        } else if (game.money.gte(luckCost)) {
            increaseSpawnerLuck(x, false);
            boughtAny = true;
        }
    }
    updateText();
    updateVisuals();
    updateRarityList();
}

function maxBuyAllSpawners() {
    let boughtAny = true;
    while (boughtAny) {
        boughtAny = false;
        let maxUnlocked = game.spawnersUnlocked;
        for (let i = 1; i <= maxUnlocked; i++) {
            let intervalCost = (i <= 3) ? game.upgradeCosts[2 + i] : game.upgradeCosts[1 + 2 * i];
            if (game.money.gte(intervalCost) && game.spawnIntervals[i - 1] > 100) {
                decreaseInterval(i, false);
                boughtAny = true;
                break; 
            }
            let luckCost = (i <= 3) ? game.upgradeCosts[5 + i] : game.upgradeCosts[2 + 2 * i];
            if (game.money.gte(luckCost)) {
                increaseSpawnerLuck(i, false);
                boughtAny = true;
                break; 
            }
        }
    }
    updateText();
    updateVisuals();
    updateRarityList();
}

async function maxBuyALL(){
    if (maxBuyMainInProgress) return;
    await maxBuyMain()
    maxBuyAllSpawners()
}

function unlockBoosts() {
    if (game.diamonds >= 250 && game.mechanicsUnlocked==1) {
        game.diamonds -= 250
        game.mechanicsUnlocked = 2
        updateText()
        document.getElementById("boosts").style.display = "inline-block";
        document.getElementById("unlockBoostsButton").style.display = "none";
        document.getElementById("unlockRBM").style.display = "inline-block";
    }
}

function TPgain(idx) {
    if (idx == 0) {
        if (game.money.gte(game.extUpgCosts[0])) {
            game.money = game.money.sub(game.extUpgCosts[0]);
            game.currentTP += 1;
            game.maxTP += 1;
            game.extUpgCosts[0] *= 1e15;
        }
    } else if (idx == 1) {
        if (game.diamonds >= game.extUpgCosts[1]) {
            game.diamonds -= game.extUpgCosts[1];
            game.currentTP += 1;
            game.maxTP += 1;
            game.extUpgCosts[1] *= 5;
        }
    } else if (idx == 2) {
        if (game.weatherRolled >= game.extUpgCosts[2]) {
            game.currentTP += 1;
            game.maxTP += 1;
            game.extUpgCosts[2] *= 4;
        }
    } else if (idx == 3) {
        if (game.ttlOrbSpawn.gte(game.extUpgCosts[3])) {
            game.currentTP += 1;
            game.maxTP += 1;
            game.extUpgCosts[3] *= 4;
        }
    }
    updateText();
    updateAllUpgradeText();
    updateVisuals();
}

function QPgain(idx) {
    if (idx == 0) {
        if (game.highestRarity >= game.QUpgCosts[0]) {
            game.currentQP += 1;
            game.maxQP += 1;
            game.QUpgCosts[0] += 5;
        }
    }
    updateText();
    updateAllUpgradeText();
    updateVisuals();
}

function updateBoostButtons() {
  document.getElementById("boost1").innerHTML =
    `Boost for 1m<br>Costs ${getBoostCost(1)} diamonds`;
  document.getElementById("boost2").innerHTML =
    `Boost for ${5 + getSTUpAmt("BST-4")}m<br>Costs ${getBoostCost(2)} diamonds`;
  document.getElementById("boost3").innerHTML =
    `Boost for 1m<br>Costs ${getBoostCost(3)} diamonds`;
  document.getElementById("boost4").innerHTML =
    `Boost for ${5 + getSTUpAmt("BST-4")}m<br>Costs ${getBoostCost(4)} diamonds`;
  document.getElementById("boost5").innerHTML =
    `Duplicate all current orbs!<br>Costs ${getBoostCost(5)} diamonds`;
    let dur = 60
    if ((getSTUpAmt("BST-3")) > 1) dur = 100
  document.getElementById("boost6").innerHTML =
    `Remove useful obstacles for ${dur}s!<br>Costs ${getBoostCost(6)} diamonds`;
}

function buyBoost(x) {
    const cost = getBoostCost(x)
    if (game.diamonds < cost) return
    if (x==5 && game.boostTimes[2] != 0) return
    if (x==6 && game.boostTimes[3] != 0) return
    game.diamonds -= cost
    game.boostData[x].uses++
    if (x==1) {
        game.boostTimes[0] += 60
        document.getElementById("moneyBoostText").style.color = "#8f8"
        document.getElementById("moneyBoostText").innerText = "2x money gain - " + formatBoostTime(game.boostTimes[0])
        updateText()
    }
    else if (x==2) {
        game.boostTimes[0] += 300 + (60 * getSTUpAmt("BST-4"))
        document.getElementById("moneyBoostText").style.color = "#8f8"
        document.getElementById("moneyBoostText").innerText = "2x money gain - " + formatBoostTime(game.boostTimes[0])
        updateText()
    }
    else if (x==3) {
        game.boostTimes[1] += 60
        document.getElementById("luckBoostText").style.color = "#8f8"
        document.getElementById("luckBoostText").innerText = "2x luck - " + formatBoostTime(game.boostTimes[1])
        updateText()
        updateRarityList()
    }
    else if (x==4) {
        game.boostTimes[1] += 300 + (60 * getSTUpAmt("BST-4"))
        document.getElementById("luckBoostText").style.color = "#8f8"
        document.getElementById("luckBoostText").innerText = "2x luck - " + formatBoostTime(game.boostTimes[1])
        updateText()
        updateRarityList()
    }
    else if (x==5) {
        let dupeCD = 60
        game.boostTimes[2] = dupeCD
        duplicateOrbs()
        document.getElementById("dupeBoostText").innerText = "Duplicate cooldown: " + formatBoostTime(game.boostTimes[2])
        updateText()
    }
    else if (x==6) {
        let prior = ""
        let dur = "00"
        if ((getSTUpAmt("BST-3")) > 1) {
            game.boostTimes[3] = 120 // 100s active + 20s downtime
            prior = "[ENHANCED] "
            dur = "40"
        } else {
            game.boostTimes[3] = 80
        }
        document.getElementById("ruoBoostText").style.color = "#8f8"
        document.getElementById("ruoBoostText").innerText = `${prior}Obstacle Remover - 1:${dur}`
        buildBoard()
        game.ORActive = true
        updateText()
    }
    updateBoostButtons()
}

function updateRarityList() {
    let moneyMult = game.moneyMultiplier.times(game.boostTimes[0] ? 2 : 1).times(game.weatherMoney).times(game.ropMoneyMultiplier)
    if (game.mechanicsUnlocked>=3) moneyMult = moneyMult.times(1.06**game.highestRarity)
    if (game.tiers >= 1) {
        moneyMult = moneyMult.times(1.05 ** getSTUpAmt("MN-1"))
        moneyMult = moneyMult.times(1.3 ** getSTUpAmt("MN-5"))
    }

    const requestedSpawner = Number.isInteger(game.rarityIndexSpawner) ? game.rarityIndexSpawner : 1;
    const selectedSpawner = requestedSpawner >= 0 && requestedSpawner <= game.spawnersUnlocked ? requestedSpawner : 1;
    const rarityIndexLuck = getRarityLuckForSpawner(selectedSpawner);

    function getOneIn(idx) {
        if (idx < 0 || idx >= rarities.length) return Infinity;
        const t = rarityIndex => Decimal.min(1, rarityIndexLuck.div(rarities[rarityIndex]));
        let p;
        if (idx === rarities.length - 1) {
            p = t(idx);
        } else if (idx === 0) {
            p = Decimal.max(0, new Decimal(1).sub(t(1)));
        } else {
            p = Decimal.max(0, t(idx).sub(t(idx + 1)));
        }
        return p.gt(0) ? new Decimal(1).div(p) : Infinity;
    }

    function formatChance(oneIn) {
        if (oneIn === Infinity || (oneIn instanceof Decimal && Number.isNaN(oneIn.mag))) return "Infinity";
        return format(oneIn, 1);
    }

    //Update pre-existing rarity slot text
    const slots = document.getElementsByClassName("raritySlot");
    const slotsText = document.getElementsByClassName("raritySlotText");
    for (let slotIndex=0; slotIndex<slotsText.length; slotIndex++) {
        let oneIn = getOneIn(slotIndex);
        let formatOneIn = formatChance(oneIn);
        if (game.hideInfinity && formatOneIn === "Infinity") {
            slots[slotIndex].style.display = "none";
        } else {
            slots[slotIndex].style.display = "block";
        }
        if (game.showBaseRarity) {
            oneIn = rarities[slotIndex];
            formatOneIn = formatChance(oneIn);
        }

        slotsText[slotIndex].innerHTML = rarityNames[slotIndex] + " | ID: " + (slotIndex+1) + "<br><span style='font-size: 17px'>$" + format(new Decimal(rarityValues[slotIndex]).times(moneyMult)) + " • 1 in " + formatOneIn + " • Obtained: "+ format(game.orbsObtained[slotIndex]) + "</span>";
    }
    while (game.raritiesDisplayed < game.highestRarity || game.raritiesDisplayed < 4) {
        //Create a div with the class 'raritySlot'
        let newSlot = document.createElement("div");
        newSlot.className = "raritySlot";
        newSlot.style.backgroundImage = "linear-gradient(" + rarityColours[game.raritiesDisplayed*2] + ", " + rarityColours[game.raritiesDisplayed*2+1] + ")";
        let oneIn = getOneIn(game.raritiesDisplayed);
        if (game.showBaseRarity) {
            oneIn = rarities[game.raritiesDisplayed];
        }
        const formatOneIn = formatChance(oneIn);
        
        newSlot.innerHTML = "<img src='img/ball" + (game.raritiesDisplayed+1) + ".png' class='raritySlotImage'><p class='raritySlotText'>" + rarityNames[game.raritiesDisplayed] + "<br><span style='font-size: 20px'>$" + format(new Decimal(rarityValues[game.raritiesDisplayed]).times(moneyMult)) + " • 1 in " + formatOneIn + "</span></p>";
        
        if (game.hideInfinity && formatOneIn === "Infinity") {
            newSlot.style.display = "none";
        }

        document.getElementById("raritiesList").appendChild(newSlot);
        game.raritiesDisplayed++
    }
    let raritiesLeft = rarities.length - game.highestRarity
    if (raritiesLeft > 3) raritiesLeft = 3
    
    const nextRarityContainers = document.getElementsByClassName("nextRarity");
    for (let i = 0; i < 3; i++) {
        if (i < raritiesLeft) {
            nextRarityContainers[i].style.display = "block";
            const currentRarityIdx = game.raritiesDisplayed + i;
            if (currentRarityIdx < rarities.length) {
                let oneIn = getOneIn(currentRarityIdx);
                if (game.showBaseRarity) {
                    oneIn = rarities[currentRarityIdx];
                }
                document.getElementsByClassName("nextRarityText")[i].innerHTML = "To be discovered...<br><span style='font-size: 20px'>$" + format(rarityValues[currentRarityIdx]*moneyMult) + " • 1 in " + formatChance(oneIn) + "</span>";
            }
        } else {
            nextRarityContainers[i].style.display = "none";
        }
    }
}
updateRarityList()

function updateRarityIndexSource() {
    const requested = Number.isInteger(game.rarityIndexSpawner) ? game.rarityIndexSpawner : 1;
    const valid = requested >= 0 && requested <= game.spawnersUnlocked;
    const source = valid ? requested : 1;
    const sourceText = source === 0 ? "base luck" : `Spawner ${source} luck`;
    const targetText = game.targetRarityId === null
        ? "current luck"
        : game.targetRarityId === 0
            ? "maximum base luck"
            : `luck tuned for rarity ID ${game.targetRarityId}`;
    const lockedText = valid ? "" : ` Spawner ${requested} is locked, so Spawner 1 is used.`;
    document.getElementById("rarityLuckSource").innerText = game.ignoreSpawnerLuck
        ? `Spawner luck upgrades are ignored; the index uses ${targetText}.${lockedText}`
        : `The index uses ${targetText} with ${sourceText}.${lockedText}`;
}

function confirmRarityIndexSpawner() {
    const input = document.getElementById("rarityIndexSpawner");
    const value = input.value.trim() === "" ? NaN : Number(input.value);
    game.rarityIndexSpawner = Number.isInteger(value) && value >= 0 && value <= 7 ? value : 1;
    if (game.rarityIndexSpawner === 1 && value !== 1) input.value = "1";
    updateRarityIndexSource();
    updateRarityList();
    save();
}

function confirmTargetRarity() {
    const input = document.getElementById("targetRarityIdInput");
    const value = input.value.trim() === "" ? null : Number(input.value);
    if (value === null) {
        game.targetRarityId = null;
        updateTargetRarityStatus();
        updateRarityIndexSource();
        updateText();
        updateBaseLuckUpgradeText();
        updateRarityList();
        save();
        return;
    }
    if (!Number.isInteger(value) || value < 0 || value > rarities.length) {
        document.getElementById("targetRarityStatus").textContent = `Enter an ID from 0 to ${rarities.length}.`;
        return;
    }
    game.targetRarityId = value;
    updateRarityIndexSource();
    updateText();
    updateBaseLuckUpgradeText();
    updateRarityList();
    save();
}

function updateTargetRarityStatus() {
    const status = document.getElementById("targetRarityStatus");
    if (!status) return;
    let text;
    if (game.targetRarityId === null) {
        text = "Using current base luck. Enter an ID, or 0 for maximum base luck.";
    } else if (game.targetRarityId === 0) {
        text = `Base luck is set to its maximum: x${format(asDecimal(game.baseLuckCap, game.baseLuck), 2)}.`;
    } else {
        text = `Base luck: x${format(game.baseLuck, 2)} (max x${format(asDecimal(game.baseLuckCap, game.baseLuck), 2)}). Tuned near rarity ID ${game.targetRarityId}'s peak chance; other rarities can still roll.`;
    }
    if (status.textContent !== text) status.textContent = text;
}

function setIgnoreSpawnerLuck(enabled) {
    game.ignoreSpawnerLuck = enabled === true;
    updateTargetRarityStatus();
    updateRarityIndexSource();
    updateText();
    updateRarityList();
    save();
}

function toggleHideInfinity() {
    game.hideInfinity = !game.hideInfinity;
    updateRarityList();
    document.getElementById("hideInfinityButton").classList.toggle("settingOn"); // Optional: for visual feedback if we used a button, but it's a checkbox
}
function showBaseRarity() {
    game.showBaseRarity = !game.showBaseRarity
    updateRarityList();
    document.getElementById("showBaseRarity").classList.toggle("settingOn");
}

function unlockRebirth() {
    if (game.diamonds >= 50 && game.mechanicsUnlocked==0) {
        game.diamonds -= 50
        game.mechanicsUnlocked = 1
        updateText()
        document.getElementById("rebirth").style.display = "inline-block";
        document.getElementById("unlockRebirthButton").style.display = "none";
        document.getElementById("unlockBoostsButton").style.display = "inline-block";
    }
}

function unlockRBM() {
    if (game.diamonds >= 800 && game.mechanicsUnlocked==2) {
        game.diamonds -= 800
        game.mechanicsUnlocked = 3
        updateText()
        document.getElementById("unlockRBM").style.display = "none";
        document.getElementById("unlockTierButton").style.display = "inline-block";
    }
}

function unlockTier() {
    if (game.diamonds >= 1600 && game.mechanicsUnlocked==3 && game.rebirths >= 15) {
        game.diamonds -= 1600
        game.mechanicsUnlocked = 4
        updateText()
        document.getElementById("tier").style.display = "inline-block";
        document.getElementById("unlockTierButton").style.display = "none";
        document.getElementById("unlockWeatherButton").style.display = "inline-block";
    }
}

function unlockWeather() {
    if (game.diamonds >= 8000 && game.mechanicsUnlocked==4 && game.tiers >= 2) {
        game.diamonds -= 8000
        game.mechanicsUnlocked = 5
        updateText()
        document.getElementById("unlockWeatherButton").style.display = "none";
        document.getElementById("weather").style.display = "inline-block";
    }
}

function keepUpLevels() {
    let keptPct = 0;
    if (getSTUpAmt("RL-1") >= 1) {
        keptPct = game.skillTreeUpgs['rless']['upgrades'][0]['levels'][getSTUpAmt("RL-1")-1] / 100;
    }
    const baseCosts = [50, 100, 500, 250, 1500, 25000, 2000, 8000, 75000, 1e10, 1e9, 5e15, 2.5e15, 1e20, 1e22, 1e38, 1e33];
    game.upgradeCosts = [...baseCosts];
    for (let i = 0; i < game.currentUpgrades.length; i++) {
             let kept = Math.floor(game.currentUpgrades[i] * keptPct);
             game.currentUpgrades[i] = kept;
             let mult = 1;
             if (i == 0) mult = 1.7; 
             else if (i == 1) mult = 2; 
             else if (i == 2) mult = 5;
             else {
                  if (i >= 3 && i <= 5) mult = 2.5 + (i-2)*0.25; 
                  else if (i == 9) mult = 3.5;
                  else if (i == 11) mult = 3.75; 
                  else if (i == 13) mult = 4.0;  
                  else if (i == 15) mult = 4.25; 
                  else mult = 4; 
              }
             if (kept > 0) {
                 game.upgradeCosts[i] = Math.floor(baseCosts[i] * (mult ** kept));
             }
             
             // Re-apply effects (Multipliers, Intervals, etc)
             if (kept > 0) {
                  if (i == 0) game.moneyMultiplier = game.moneyMultiplier.times(Decimal.pow(1.15, kept));
                  else if (i == 1) game.baseLuckCap = game.baseLuckCap.times(Decimal.pow(1.2, kept));
                  else if (i == 2) game.diamondChance += (0.001 * kept);
                  else {
                       let sId = 0;
                       let isInt = false;
                       
                       if (i >= 3 && i <= 5) { sId = i - 2; isInt = true; }
                       else if (i == 9) { sId = 4; isInt = true; }
                       else if (i == 11) { sId = 5; isInt = true; }
                       else if (i == 13) { sId = 6; isInt = true; }
                       else if (i == 15) { sId = 7; isInt = true; }
                       else if (i >= 6 && i <= 8) { sId = i - 5; }
                       else if (i == 10) { sId = 4; }
                       else if (i == 12) { sId = 5; }
                       else if (i == 14) { sId = 6; }
                       else if (i == 16) { sId = 7; }
                       
                       if (sId > 0) {
                           if (isInt) {
                               game.spawnIntervals[sId-1] = game.spawnIntervals[sId-1] || (sId===1?1000:(sId===2?2000:(sId===3?4000:(sId===4?10000:(sId===5?50000:(sId===6?100000:180000))))));
                               game.spawnIntervals[sId-1] *= (0.95 ** kept); 
                               if (game.spawnIntervals[sId-1] < 100) game.spawnIntervals[sId-1] = 100;
                           } else {
                               let baseSpawnerLuck = [1, 1.5, 2.5, 10, 100, 1000, 25000];
                               game.spawnerLuck[sId-1] = new Decimal(baseSpawnerLuck[sId-1]).times(Decimal.pow(1.1, kept));
                           }
                       }
                  }
             }
        }
    applyTargetBaseLuck();
}

function rebirth() {
    const plan = getRebirthPlan();
    if (!game.money.gte(plan.required)) return;
    if (game.confirmRebirth !== false) {
        showActionConfirmation("rebirth", "Rebirthing resets your money, upgrades, and boost timers. Continue?");
        return;
    }
    performRebirth();
}

function performRebirth() {
    const plan = getRebirthPlan();
    if (!Number.isSafeInteger(plan.count) || plan.count < 1) return;
    const nextRebirthCount = game.rebirths + plan.count;
    if (!Number.isSafeInteger(nextRebirthCount)) return;
    const animationBefore = captureProgressionStats();
    if (game.money.gte(plan.required)) {
        game.rebirths = nextRebirthCount;
        gtag('event', 'rebirth');
        game.resetlog[`t${game.tiers}r${game.rebirths}`] = formatTime(game.timePlayed);
        game.diamonds = Math.floor(game.diamonds / 10 * 9)
        // CurrencyReset must come BEFORE keepUpLevels so that the base values (moneyMultiplier, baseLuck, spawnIntervals, spawnerLuck, etc.) are established first, and keepUpLevels() can then multiply on top of them.
        if (getSTUpAmt("RL-4") < 1) {
            CurrencyReset(boost=true)
        } else {
            CurrencyReset(boost=false)
        }
        keepUpLevels()
        updateAllUpgradeText()
        updateVisuals()
        save()
        if (game.rebirthAnimationEnabled !== false) {
            showProgressionAnimation("rebirth", animationBefore, captureProgressionStats(), 2000);
        }
    }
}

function CurrencyReset(boost=true) {
    game.money = new Decimal(0)
    game.moneyMultiplier = Decimal.pow(2, game.tiers)
    game.baseLuckCap = Decimal.pow(2, game.rebirths).times(Decimal.pow(3, game.tiers))
    game.baseLuck = game.baseLuckCap
    game.diamondChance = 0.01
    game.timeSpentinReb = 0
    game.spawnIntervals = [1000, 2000, 4000, 10000, 50000, 100000, 180000];
    game.spawnerLuck = [1, 1.5, 2.5, 10, 100, 1000, 25000].map(value => new Decimal(value));
    if (boost) {
        game.boostTimes = [0, 0, 0, 0];
        document.getElementsByClassName("boostText")[0].style.color = "#bbb"
        document.getElementsByClassName("boostText")[0].innerText = "2x money gain - 0:00:00 (Inactive)"
        document.getElementsByClassName("boostText")[1].style.color = "#bbb"
        document.getElementsByClassName("boostText")[1].innerText = "2x luck - 0:00:00 (Inactive)"
        document.getElementsByClassName("boostText")[2].innerText = "Duplicate cooldown: " + game.boostTimes[2] + "s"
    }
    updateRarityList()
    deleteAllOrbs()
    updateText()
    updateAllUpgradeText()
    updateVisuals()
    updateRarityList()
    save();
}

function xLuckBODiamondUp() {
    if (game.diamonds >= game.newUpgCosts[0]) {
        game.diamonds -= game.newUpgCosts[0]
        game.newUpgCosts[0] *= 2
        game.diamondLuck = game.diamondLuck.times(1.1)
        updateAllUpgradeText()
        updateText()
        updateVisuals()
    }
}

function canAffordTier() {
    if (game.tiers == 0 && game.orbsObtained[13] >= 50) {
        return true
    } else if (game.tiers == 1 && game.orbsObtained[20] >= 10) {
        return true
    } else if (game.tiers == 2 && game.orbsObtained[29] >= 5) {
        return true
    } else if (game.tiers == 3 && game.orbsObtained[37] >= 750) {
        return true
    } else {
        return false
    }
}

function tier() {
    if (game.confirmTier !== false && canAffordTier()) {
        showActionConfirmation("tier", "Tiering resets your current progress and starts the next tier. Continue?");
        return;
    }
    performTier();
}

function performTier() {
    if (canAffordTier()) {
        const animationBefore = captureProgressionStats();
        game.resetlog[`t${game.tiers}r${game.rebirths}`] = formatTime(game.timePlayed);
        game.tiers++
        game.passiveWeatherCooldown = 180;
        game.passiveWeatherRollsThisTier = 0;
        gtag('event', 'tier_up');
        if (getSTUpAmt("RL-3") >= 1) {
            game.rebirths = Math.floor(game.rebirths * game.skillTreeUpgs['rless']['upgrades'][2]['levels'][getSTUpAmt("RL-3")-1]/100)
        } else {
            game.rebirths = 0
        }
        game.diamonds = 0
        game.weatherpts = 0
        game.automationpts = 0
        game.weatherPower = Math.floor(game.weatherPower / 2)
        if (!(getSTUpAmt("RL-5"))) game.weatherUpCosts[2] = 3
        game.weatherUpCosts[0] = 0.8
        game.spawnersUnlocked = 1
        game.timeSpentinTier = 0
        for (let i=1; i<=6; i++) {
            game.boostData[i]['uses'] = 0
        }
        game.upgradeCosts = [50, 100, 500, 250, 1500, 25000, 2000, 8000, 75000, 1e10, 1e9, 5e15, 2.5e15, 1e20, 1e22, 1e38, 1e33];
        if (!game.currentUpgrades) game.currentUpgrades = new Array(17).fill(0);
        else game.currentUpgrades.fill(0);
        game.maxTP++;
        if (game.tiers == 1) {
            game.maxTP++;
            game.currentTP++;
        }
        if (!(getSTUpAmt("RL-5"))) game.weatherMoney = 1
        game.currentTP++;
        game.maxQP++;
        game.currentQP++;
        game.qpRespecsAvailable = Math.max(0, game.qpRespecsAvailable || 0) + 1;
        CurrencyReset(boost=true)
        buildBoard()
        updateBoostButtons()
        if (game.tierAnimationEnabled !== false) {
            showProgressionAnimation("tier", animationBefore, captureProgressionStats(), 8000);
        }
    }
}

function captureProgressionStats() {
    return { rebirths: game.rebirths, tiers: game.tiers };
}

function showProgressionAnimation(type, before, after, duration) {
    const isTier = type === "tier";
    const overlay = document.createElement("section");
    overlay.className = `progressionOverlay ${isTier ? "progressionTier" : "progressionRebirth"}`;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", isTier ? "Tier up animation" : "Rebirth animation");

    const previousRootOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    const close = () => {
        overlay.remove();
        document.documentElement.style.overflow = previousRootOverflow;
        document.body.style.overflow = previousBodyOverflow;
    };
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    overlay.addEventListener("wheel", event => event.preventDefault(), { passive: false });
    overlay.addEventListener("touchmove", event => event.preventDefault(), { passive: false });

    const heading = document.createElement("p");
    heading.className = "progressionHeading";
    heading.textContent = "";
    heading.hidden = true;
    const shout = document.createElement("h1");
    shout.className = "progressionShout";
    shout.textContent = isTier ? "YOU TIERED UP!" : "YOU REBIRTHED!";
    shout.hidden = true;
    const stats = document.createElement("div");
    stats.className = "progressionStats";
    const fromToMarkup = (key, fromValue) => `<b class="progressionFromTo"><span>${fromValue}</span><i aria-hidden="true">&gt;&gt;</i><span data-stat="${key}">${fromValue}</span></b>`;
    if (isTier) {
        stats.innerHTML = [
            `<div><span>Tier</span>${fromToMarkup("tiers", format(before.tiers))}</div>`,
            `<div><span>Tier Luck Multiplier</span>${fromToMarkup("tierLuck", `x${formatMultiplierValue(3 ** before.tiers)}`)}</div>`,
            `<div><span>Tier Money Multiplier</span>${fromToMarkup("tierMoney", `x${formatMultiplierValue(2 ** before.tiers)}`)}</div>`,
            `<div><span>Tier Diamond Bonus</span>${fromToMarkup("tierDiamonds", `+${format(before.tiers * 15)}%`)}</div>`,
            `<div><span>Tier Spawn Cap</span>${fromToMarkup("tierSpawnCap", `+${format(before.tiers * 10)}`)}</div>`
        ].join("");
    } else {
        const beforeRebirthCount = format(before.rebirths);
        const afterRebirthCount = format(after.rebirths);
        const rebirthRows = [
            `<div><span>Rebirths</span><b class="progressionFromTo"><span>${beforeRebirthCount}</span><i aria-hidden="true">&gt;&gt;</i><span class="progressionCountClip"><span class="progressionCountReel" data-stat="rebirths"><span>${beforeRebirthCount}</span><span>${afterRebirthCount}</span></span></span></b></div>`,
            `<div><span>Rebirth Luck Multiplier</span>${fromToMarkup("rebirthLuck", `x${formatMultiplierValue(Decimal.pow(2, before.rebirths))}`)}</div>`
        ];
        if (after.rebirths >= 100 || before.rebirths >= 100) {
            rebirthRows.push(`<div><span>Automation Point Multiplier</span>${fromToMarkup("rebirthAP", `x${format(getRebirthAutomationPointMultiplier(before.rebirths), 2)}`)}</div>`);
        }
        if (after.rebirths >= 30 || before.rebirths >= 30) {
            rebirthRows.push(`<div><span>Rebirth Diamond Multiplier</span>${fromToMarkup("rebirthDiamonds", `x${formatMultiplierValue(getRebirthDiamondMultiplier(before.rebirths))}`)}</div>`);
        }
        stats.innerHTML = rebirthRows.join("");
    }
    const statValues = Object.fromEntries([...stats.querySelectorAll("[data-stat]")].map(node => [node.dataset.stat, node]));
    const features = document.createElement("p");
    features.className = "progressionFeature";
    features.hidden = true;
    if (isTier) {
        const featureText = [
            "Unlock the Skill Tree",
            "Unlock Automation",
            "Weather and Diamonds are affected by slot multipliers; base Weather Point gain is halved",
            "Unlock another Skill Tree branch and Deflation"
        ][after.tiers - 1] || "No new feature unlocked at this tier.";
        features.textContent = `New feature: ${featureText}`;
    }
    const closeButton = document.createElement("button");
    closeButton.className = "progressionClose";
    closeButton.textContent = "Click to continue";
    closeButton.hidden = true;
    closeButton.addEventListener("click", close);
    overlay.append(heading, shout, stats, features, closeButton);
    document.body.appendChild(overlay);

    const ease = value => value * value * (3 - 2 * value);
    const lerp = (from, to, amount) => from + (to - from) * amount;
    const displayCount = value => format(Math.round(value));
    const render = amount => {
        const rebirths = lerp(before.rebirths, after.rebirths, amount);
        const tiers = lerp(before.tiers, after.tiers, amount);
        if (isTier) {
            statValues.tiers.textContent = displayCount(tiers);
            statValues.tierLuck.textContent = `x${formatMultiplierValue(3 ** tiers)}`;
            statValues.tierMoney.textContent = `x${formatMultiplierValue(2 ** tiers)}`;
            statValues.tierDiamonds.textContent = `+${format(Math.round(tiers * 15))}%`;
            statValues.tierSpawnCap.textContent = `+${format(Math.round(tiers * 10))}`;
        } else {
            statValues.rebirths.style.transform = `translateY(-${amount * 50}%)`;
            const fromLuck = Decimal.pow(2, before.rebirths);
            const toLuck = Decimal.pow(2, after.rebirths);
            statValues.rebirthLuck.textContent = `x${formatMultiplierValue(interpolateLogScale(fromLuck, toLuck, amount))}`;
            if (statValues.rebirthDiamonds) {
                const rebirthCount = lerp(before.rebirths, after.rebirths, amount);
                statValues.rebirthDiamonds.textContent = `x${formatMultiplierValue(getRebirthDiamondMultiplier(rebirthCount))}`;
            }
            if (statValues.rebirthAP) {
                const fromMultiplier = getRebirthAutomationPointMultiplier(before.rebirths);
                const toMultiplier = getRebirthAutomationPointMultiplier(after.rebirths);
                statValues.rebirthAP.textContent = `x${format(lerp(fromMultiplier, toMultiplier, amount), 2)}`;
            }
        }
    };
    render(0);

    const startedAt = performance.now();
    const announceAt = duration * 0.18;
    const countAt = duration * 0.24;
    const countEnds = duration * 0.98;
    const animate = now => {
        if (!overlay.isConnected) return;
        const elapsed = now - startedAt;
        if (elapsed >= announceAt && shout.hidden) {
            shout.hidden = false;
            shout.classList.add("is-popping");
            if (isTier) features.hidden = false;
        }
        if (elapsed >= countAt) {
            const progress = Math.min(1, (elapsed - countAt) / (countEnds - countAt));
            render(ease(progress));
        }
        if (elapsed >= duration) {
            render(1);
            closeButton.hidden = false;
            closeButton.focus();
            return;
        }
        requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
}

function recalculateSpentPoints() {
    let spentTP = 0;
    let spentQP = 0;

    for (const cat in game.skillTreeUpgs) {
        const catData = game.skillTreeUpgs[cat];
        if (!catData || !catData.bought || !catData.upgrades) continue;

        const isQP = (cat === 'rless' || cat === 'max');

        catData.bought.forEach((level, idx) => {
            if (level === 0) return;
            const upg = catData.upgrades[idx];
            let upgTotalSpent = 0;

            for (let i = 0; i < level; i++) {
                let cost = upg.costs ? upg.costs[i] : upg.cost;
                if (upg.infinite && upg.id !== "MN-1" && upg.id !== "MN-2" && upg.id !== "MN-3" && upg.id !== "MN-4") {
                    cost = upg.cost * (2 ** i);
                }
                upgTotalSpent += cost;
            }

            if (isQP) spentQP += upgTotalSpent;
            else spentTP += upgTotalSpent;
        });
    }

    game.spentTP = spentTP;
    
    // Recalculate maxTP and maxQP to ensure consistency
    let add = Math.log(game.extUpgCosts[0] / 1e33) / Math.log(1e15) + Math.log(game.extUpgCosts[1] / 10000) / Math.log(5) + Math.log(game.extUpgCosts[2] / 10) / Math.log(4) + (Math.log(game.extUpgCosts[3] / 500000)/Math.log(4));
    const ropBonusTP = Math.floor(getROPLog10() / 50);
    game.maxTP = game.tiers + add + ropBonusTP;
    if (game.tiers >= 1) game.maxTP++;
    
    game.maxQP = game.tiers + Math.floor(game.maxTP / 5);
    game.maxQP += (game.QUpgCosts[0] - 40)/5
    game.maxQP = Math.max(0, game.maxQP - Math.max(0, game.qpMaxPenalty || 0));
    
    game.currentTP = game.maxTP - game.spentTP;
    game.ropAwardedTP = ropBonusTP;
    game.currentQP = game.maxQP - spentQP;
    updateWeatherStats();
}

function updateWeatherStats() {
    let mult = 1 + (0.1 * Math.log2(game.weatherPower + 1));
    game.weatherChance = Math.min(1, (1 / 250) * mult);

    let baseCap = 50 + getSTUpAmt("SPW-2") * 20;
    let tierBonus = game.tiers * 10
    let superCap = 10 + getSTUpAmt("SPW-2")*2;
    let powerBonus = Math.floor(Math.log(game.weatherPower + 1) / Math.log(3) * 2);
    game.spawnCap = baseCap + tierBonus;
    game.superSpawnCap = superCap + powerBonus
}

function buyAutomation(idx) {
    let costs = [1000, 2500, 500000, 700000, 10000000];
    let cost = costs[idx];
    if (idx < 2) {
        cost = Math.floor(costs[idx] * (game.automation.scales[idx] ** game.automation.levels[idx]));
    }
    
    if (game.automationpts >= cost) {
        if (idx == 2 && getSTUpAmt("MAX-1") < 1) return;
        if (idx == 3 && getSTUpAmt("MAX-2") < 1) return;
        if (idx >= 2 && game.automation.levels[idx] >= 1) return; // AUTO-3/4/5 are one-time
        game.automationpts -= cost;
        game.automation.levels[idx]++;
        if (idx < 2) {
            if (game.automation.timers[idx] > 60 * (0.95 ** game.automation.levels[idx])) {
                game.automation.timers[idx] = 60 * (0.95 ** game.automation.levels[idx]);
            }
        }
        updateAutomationUI();
        updateText();
    }
}

function toggleAutomation(idx) {
    if (!game.automation.enabled) {
        game.automation.enabled = [true, true];
    }
    game.automation.enabled[idx] = !game.automation.enabled[idx];
    updateAutomationUI();
}

function updateAutomationAndData() {
    if (game.inSkillTree) return;
    for (let i = 0; i < 2; i++) {
        let isEnabled = game.automation.enabled ? game.automation.enabled[i] : true;
        if (game.automation.levels[i] > 0 && isEnabled) {
            let maxTime = 60 * (0.95 ** game.automation.levels[i]);
            if (game.automation.timers[i] <= 0) {
                performAutomation(i);
                game.automation.timers[i] = maxTime;
            } else {
                game.automation.timers[i] -= 0.1;
            }
        }
    }

    // data part
    game.accurateTimePlayed += 0.1
    if (game.accurateTimePlayed < game.timePlayed) {
        game.accurateTimePlayed = game.timePlayed
    }
    game.moneyHistory.push({time: game.accurateTimePlayed, amt: game.totalMoney})
    game.diamondHistory.push({time: game.accurateTimePlayed, amt: game.totalDiamonds})
    if (game.accurateTimePlayed-60 > game.moneyHistory[0]["time"]) {
        game.moneyHistory.splice(0, game.accurateTimePlayed - (game.moneyHistory[0]["time"] + 60)); 
    }
    if (game.accurateTimePlayed-60 >= game.diamondHistory[0]["time"]) {
        game.diamondHistory.splice(0, game.accurateTimePlayed - (game.diamondHistory[0]["time"] + 60)); 
    }
    game.moneyAvgRate = asDecimal(Object(game.moneyHistory).at(-1)["amt"]).sub(game.moneyHistory[0]["amt"]).div(Math.max((Object(game.moneyHistory).at(-1)["time"]-game.moneyHistory[0]["time"]),1))
    game.diamondAvgRate = (Object(game.diamondHistory).at(-1)["amt"]-game.diamondHistory[0]["amt"])/Math.max((Object(game.diamondHistory).at(-1)["time"]-game.diamondHistory[0]["time"]), 1)

    updateAutomationUI();
}

function buyMostEfficientPotion(shortBoostId, longBoostId) {
    const shortCost = getBoostCost(shortBoostId);
    const longCost = getBoostCost(longBoostId);
    const shortRate = shortCost / 60;
    const longDuration = 300 + (60 * getSTUpAmt("BST-4"));
    const longRate = longCost / longDuration;
    const bestValueId = longRate <= shortRate ? longBoostId : shortBoostId;
    const otherId = bestValueId === longBoostId ? shortBoostId : longBoostId;
    const bestValueCost = getBoostCost(bestValueId);
    if (game.diamonds >= bestValueCost) buyBoost(bestValueId);
    else if (game.diamonds >= getBoostCost(otherId)) buyBoost(otherId);
}

function updateAutomationUI() {
    let costs = [1000, 2500, 500000, 700000, 10000000];
    for (let i = 0; i < 4; i++) {
        let btn = document.getElementById("autoUpg" + (i + 1));
        if (!btn) continue;
        let cost = costs[i];
        if (i == 0) {
            cost = Math.floor(costs[i] * (game.automation.scales[i] ** game.automation.levels[i]));
            setUpgradeButtonHTML(btn, `Automate MAIN (Increase Money Mult, Base Luck, Diamond Chance Upgrades)<br>Cost: ${format(cost)} AP<br>Cooldown: ${format(60 * (0.95 ** game.automation.levels[i]),4)}s >> ${format(60 * (0.95 ** (game.automation.levels[i]+1)),4)}s`);
        } else if (i == 1) {
            cost = Math.floor(costs[i] * (game.automation.scales[i] ** game.automation.levels[i]));
            setUpgradeButtonHTML(btn, `Automate ALL Spawner Upgrades<br>Cost: ${format(cost)} AP<br>Cooldown: ${format(60 * (0.95 ** game.automation.levels[i]),4)}s >> ${format(60 * (0.95 ** (game.automation.levels[i]+1)),4)}s`);
        } else {
            if (game.automation.levels[i] >= 1) {
                setUpgradeButtonHTML(btn, `AUTO-${i + 1} (${i == 2 ? "MAIN Automation MAX BUY" : "Spawner Automation MAX BUY"})<br>(BOUGHT)`);
                btn.disabled = true;
            } else {
                setUpgradeButtonHTML(btn, `AUTO-${i + 1} (${i == 2 ? "MAIN Automation MAX BUY (Also requires MAX-1)" : "Spawner Automation MAX BUY (Also requires MAX-2)"})<br>Cost: ${format(cost)} AP`);
            }
        }
        const bought = i >= 2 && game.automation.levels[i] >= 1;
        const requirementsMet = (i !== 2 || getSTUpAmt("MAX-1") >= 1) && (i !== 3 || getSTUpAmt("MAX-2") >= 1);
        const canAfford = !bought && requirementsMet && game.automationpts >= cost;
        btn.disabled = bought;
        btn.style.backgroundImage = bought
            ? "linear-gradient(#888, #666)"
            : canAfford ? "linear-gradient(#9e9, #7c7)" : "linear-gradient(#fff, #bbb)";
        btn.style.border = bought ? "2px solid #555" : canAfford ? "2px solid #060" : "2px solid #888";
    }
    
    const autoPotionButton = document.getElementById("autoUpg5");
    if (autoPotionButton) {
        const autoPotionBought = game.automation.levels[4] >= 1;
        setUpgradeButtonHTML(autoPotionButton, autoPotionBought
            ? "AUTO-5 Auto-Potion<br>(BOUGHT)"
            : `AUTO-5 Auto-Potion: buy the best value 2x Money/Luck potions<br>Cost: ${format(costs[4])} AP`);
        autoPotionButton.disabled = autoPotionBought;
        const canAfford = !autoPotionBought && game.automationpts >= costs[4];
        autoPotionButton.style.backgroundImage = autoPotionBought
            ? "linear-gradient(#888, #666)"
            : canAfford ? "linear-gradient(#9e9, #7c7)" : "linear-gradient(#fff, #bbb)";
        autoPotionButton.style.border = autoPotionBought ? "2px solid #555" : canAfford ? "2px solid #060" : "2px solid #888";
    }

    for (let i = 0; i < 2; i++) {
        let bar = document.getElementById("autoBar" + (i + 1));
        let timerText = document.getElementById("autoTimerText" + (i + 1));
        let toggle = document.getElementById("autoToggle" + (i + 1));
        
        if (toggle && game.automation.enabled) {
            toggle.checked = game.automation.enabled[i];
        }
        
        if (game.automation.levels[i] > 0) {
            let maxTime = 60 * (0.95 ** game.automation.levels[i]);
            let progress = (1 - (game.automation.timers[i] / maxTime)) * 100;
            bar.style.width = progress + "%";
            timerText.innerText = game.automation.timers[i].toFixed(1) + "s";
        } else {
            bar.style.width = "0%";
            timerText.innerText = "Locked";
        }
    }
}

function performAutomation(idx) {
    if (idx == 0) {
        // AUTO-1: Main
        if (game.automation.levels[2] >= 1 && getSTUpAmt("MAX-1") >= 1) {
            maxBuyMain();
        } else {
            increaseMultiplier(false);
            increaseLuck(false);
            increaseDiamondChance(false);
        }
    } else if (idx == 1) {
        // AUTO-2: Spawner
        if (game.automation.levels[3] >= 1 && getSTUpAmt("MAX-2") >= 1) {
            maxBuyAllSpawners();
        } else {
            for (let i = 1; i <= game.spawnersUnlocked; i++) {
                decreaseInterval(i, false);
                increaseSpawnerLuck(i, false);
            }
        }
    }
    updateText();
}

function updateSkillTree() {
    recalculateSpentPoints();
    renderSkillTree();
    document.getElementById("skillPtsText").innerText = "You have " + game.currentTP + "/" + game.maxTP + " Tier Points (TP). You can spend TP on Upgrades to aid your progression!"
    document.getElementById("qolPtsText").innerText = "You have " + game.currentQP + "/" + game.maxQP + " QoL Points (QP). Gain 1 QP for every 5 TP and for every Tier."
    const qpRespecButton = document.getElementById("qpRespecButton");
    qpRespecButton.innerHTML = `Respec QP<br>(${game.qpRespecsAvailable || 0} available)`;
    qpRespecButton.disabled = (game.qpRespecsAvailable || 0) < 1;
    if (game.tiers >= 4) {
        game.skillTreeUpgs["max"]["unlocked"][4] = true
        game.skillTreeUpgs["rless"]["unlocked"][4] = true
        game.skillTreeUpgs["spawner"]["unlocked"][4] = true
        game.skillTreeUpgs["boost"]["unlocked"][4] = true
        game.skillTreeUpgs["main"]["unlocked"][4] = true
    }
}

function checkUpgradeUnlocked(reqs) {
    if (!reqs) return true;
    for (const req of reqs) {
        let found = false;
        for (const cat in game.skillTreeUpgs) {
            const catData = game.skillTreeUpgs[cat];
            if (!catData || !catData.upgrades) continue;
            const upgrades = catData.upgrades;
            const index = upgrades.findIndex(u => u.id === req);
            if (index !== -1 && catData.bought[index] > 0) {
                found = true;
                break;
            }
        }
        if (!found) return false;
    }
    return true;
}

function renderSkillTree() {
    const categories = ['main', 'spawner', 'boost', 'rless', 'max'];
    categories.forEach(cat => {
        const column = document.getElementById(`column-${cat}`);
        if (!column) return;
        const list = column.querySelector('.upgradeList');
        if (!list) return;
        list.innerHTML = '';
        
        const catData = game.skillTreeUpgs[cat];
        if (!catData || !catData.upgrades) return;
        catData.upgrades.forEach((upg, index) => {
            if (catData.unlocked && !catData.unlocked[index]) return;

            const card = document.createElement('div');
            card.className = 'upgradeCard';
            const boughtCount = catData.bought[index];
            
            let isMaxed = false;
            if (upg.infinite) isMaxed = false;
            else if (upg.max) isMaxed = boughtCount >= upg.max;
            else if (upg.levels) isMaxed = boughtCount >= upg.levels.length;
            else isMaxed = boughtCount > 0;

            const isUnlocked = checkUpgradeUnlocked(upg.req);
            
            if (isMaxed) card.classList.add('bought');
            if (!isUnlocked) card.classList.add('locked');
            
            let statusText = '';
            let effectText = '';
            let variantCount = 0;
            if (getSTUpAmt("SPW-3") > 0) variantCount++;
            if (getSTUpAmt("SPW-3") > 0) variantCount++;
            if (getSTUpAmt("MN-4") > 4) variantCount++;
            if (upg.id === "MN-1") effectText = `Current: x${(1.07 ** boughtCount).toFixed(2)} Money`;
            else if (upg.id === "MN-2") effectText = `Current: x${(1.10 ** boughtCount).toFixed(2)} Luck`;
            else if (upg.id === "MN-3") effectText = `Current: x${(1.05 ** boughtCount).toFixed(2)} Diamonds`;
            else if (upg.id === "MN-5") effectText = `Current: /${(2 ** boughtCount).toFixed(2)} Rebirth Cost, x${(1.3 ** boughtCount).toFixed(2)} Luck`;
            else if (upg.id === "MN-4") effectText = `Current: +${boughtCount}% Shiny`;
            else if (upg.id === "RL-1") effectText = `Current: ${upg.levels[boughtCount-1] || 0}% Upgrades Kept`;
            else if (upg.id === "RL-2") effectText = `Current: ${format(1 + (Math.log2(Math.max(2, game.totalLuck.max(100).log10().toNumber()))/20*boughtCount), 4)}x Luck if Current Luck below Best Luck (Effect increases when Best Luck is higher)`;
            else if (upg.id === "RL-3") effectText = `Current: ${upg.levels[boughtCount-1] || 0}% Rebirths Kept`;
            else if (upg.id === "BST-4") effectText = `Current: 5-minute x2 boosts last ${5 + boughtCount} minutes`;
            else if (upg.id === "BST-5") effectText = `Current: +${boughtCount * 10}s Duration`;
            else if (upg.id === "SPW-1") effectText = `Current: +${boughtCount} Spawners`;
            else if (upg.id === "SPW-2") effectText = `Current: +${boughtCount * 20} Base Capacity, +${boughtCount * 2} Super Capacity`;
            else if (upg.id === "SPW-3") effectText = `Current: ${variantCount} Variants Unlocked`;
            else if (upg.id === "SPW-4") effectText = `Current: +${boughtCount * 10}% Chance`;
            else if (upg.id === "SPW-5") effectText = `Current: ${100 - (boughtCount * 5)}% Orb Size`;

            if (isMaxed) {
                statusText = `<p class="upgradeStatus boughtText">Bought!</p>`;
            } else if (!isUnlocked) {
                statusText = `<p class="upgradeStatus lockedText">Locked<br>(Requires ${upg.req.join(', ')})</p>`;
            } else {
                let cost = upg.costs ? upg.costs[boughtCount] : upg.cost;
                if (upg.infinite && upg.id !== "MN-1" && upg.id !== "MN-2" && upg.id !== "MN-3" && upg.id !== "MN-4") cost = upg.cost * (2 ** boughtCount);
                if (cat === "rless" || cat === "max") statusText = `<p class="upgradeStatus costText">Cost: ${cost} QP</p>`;
                else statusText = `<p class="upgradeStatus costText">Cost: ${cost} TP</p>`;
                
                let progressText = '';
                if (upg.infinite) progressText = `Bought: ${boughtCount}`;
                else if (upg.max) progressText = `Bought: ${boughtCount}/${upg.max}`;
                else if (upg.levels) progressText = `Bought: ${boughtCount}/${upg.levels.length}`;
                else progressText = boughtCount > 0 ? 'Bought' : 'Not Bought';
                
                statusText += `<p class="upgradeStatus costText" style="font-size:14px">${progressText}</p>`;
            }

            card.innerHTML = `
                <div class="upgradeId">${upg.id}</div>
                <div class="upgradeTitle">${isUnlocked ? upg.name : 'Locked'}</div>
                <div class="upgradeDesc">${isUnlocked ? upg.desc : ''}</div>
                <div class="upgradeDesc" style="color: #8f8; font-size: 14px; margin-top: 5px;">${isUnlocked ? effectText : ''}</div>
                ${statusText}
            `;
            
            if (isUnlocked && !isMaxed) {
                card.onclick = () => buySkillTreeUpg(cat, index);
            }
            
            list.appendChild(card);
        });
    });
}

function buySkillTreeUpg(cat, index) {
    const catData = game.skillTreeUpgs[cat];
    const upg = catData.upgrades[index];
    const currentLevel = catData.bought[index];
    
    if ((catData.unlocked && !catData.unlocked[index]) || !checkUpgradeUnlocked(upg.req)) return;

    let cost = upg.costs ? upg.costs[currentLevel] : upg.cost;
    if (upg.infinite && upg.id !== "MN-1" && upg.id !== "MN-2" && upg.id !== "MN-3" && upg.id !== "MN-4") cost = upg.cost * (2 ** currentLevel);
    
    if (cat === "rless" || cat === "max") {
        if (game.currentQP >= cost) {
            catData.bought[index]++;
            updateSkillTree();
        }
    } else {
        if (game.currentTP >= cost) {
            catData.bought[index]++;
            updateSkillTree();
            if (upg.id === "BST-4") updateBoostButtons();
            save();
        }
    }
}

function respecQPUpgrades() {
    if ((game.qpRespecsAvailable || 0) < 1) return;
    if (!confirm("Use one QP respec? This resets every QoL Point upgrade and refunds the spent QP.")) return;

    for (const category of ["rless", "max"]) {
        const bought = game.skillTreeUpgs[category]?.bought;
        if (Array.isArray(bought)) bought.fill(0);
    }
    game.qpRespecsAvailable--;
    updateSkillTree();
    updateAllUpgradeText();
    updateText();
    updateVisuals();
    updateRarityList();
    save();
}

function toggleBoostWeatherResetOptions() {
    document.getElementById("resetBoostWeatherCostsChoiceModal").hidden = false;
}

function closeBoostWeatherResetOptions() {
    document.getElementById("resetBoostWeatherCostsChoiceModal").hidden = true;
}

function chooseBoostWeatherReset(payment) {
    closeBoostWeatherResetOptions();
    if (payment === "qp") {
        if (game.currentQP < 1 || game.maxQP < 1) {
            alert("You need at least 1 available QP for this option.");
            return;
        }
        showActionConfirmation("resetBoostWeatherCostsQp", "Are you sure? Boost costs and the Weather Roll cost will reset, and your current and maximum QP will each decrease by 1.");
    } else if (payment === "rebirth") {
        if (game.rebirths < 20) {
            alert("You need at least 20 Rebirths for this option.");
            return;
        }
        showActionConfirmation("resetBoostWeatherCostsRebirth", "Are you sure? Boost costs and the Weather Roll cost will reset, you will lose 20 Rebirths, and a Rebirth reset will occur.");
    }
}

function resetBoostWeatherCosts(payment) {
    if (payment === "qp") {
        if (game.currentQP < 1 || game.maxQP < 1) return;
        game.qpMaxPenalty = Math.max(0, game.qpMaxPenalty || 0) + 1;
    } else if (payment === "rebirth") {
        if (game.rebirths < 20) return;
        game.rebirths -= 20;
        game.diamonds = Math.floor(game.diamonds * 0.9);
        game.timeSpentinReb = 0;
        CurrencyReset(boost=true);
        keepUpLevels();
    } else {
        return;
    }

    for (let id = 1; id <= 6; id++) {
        if (game.boostData[id]) game.boostData[id].uses = 0;
    }
    // Reset only the first Weather upgrade (Weather Roll cost). Preserve the
    // costs for unlocking weathers and the WP money multiplier upgrade.
    game.weatherUpCosts[0] = 0.8;
    updateBoostButtons();
    updateAllUpgradeText();
    updateSkillTree();
    updateText();
    updateVisuals();
    buildBoard();
    updateRarityList();
    save();
}

function respecSkillTree() {
    if (confirm("Are you sure? This will reduce your Rebirths by 2, and perform a Rebirth reset but diamonds are reset!")) {
        // Refund TP
        for (const cat in game.skillTreeUpgs) {
            if (cat === 'rless' || cat === 'max') continue; // QP upgrades are permanent
            if (game.skillTreeUpgs[cat].bought) {
                game.skillTreeUpgs[cat].bought.fill(0);
            }
        }
        updateSkillTree();
        // Force Tier Reset (without incrementing Tier)
        game.rebirths = Math.max(game.rebirths - 2, 0);
        game.diamonds = 0;
        game.spawnersUnlocked = 1;
        game.upgradeCosts = [50, 100, 500, 250, 1500, 25000, 2000, 8000, 75000, 1e10, 1e9, 5e15, 2.5e15, 1e20, 1e22, 1e38, 1e33];
        
        // Explicitly reset current upgrades count as we are wiping the costs
        if (!game.currentUpgrades) game.currentUpgrades = new Array(17).fill(0);
        else game.currentUpgrades.fill(0);
        CurrencyReset(boost=true)

        buildBoard();
        updateBoostButtons();
        updateSkillTree();
    }
}

function skillTreeToggle() {
    game.inSkillTree = true;
    updateSkillTree()
    document.getElementById("skillTree").style.display = "block";
}

function closeSkillTree() {
    game.inSkillTree = false;
    document.getElementById("skillTree").style.display = "none";
}

function updateVariantIndex() {
    const variantIndex = document.getElementById("variantIndex");
    const variantList = document.getElementById("variantList");
    if (!variantIndex || !variantList) return;

    const spw3 = getSTUpAmt("SPW-3");
    const mn4 = getSTUpAmt("MN-4");

    if (spw3 === lastVariantLevels.spw3 && mn4 === lastVariantLevels.mn4) return;
    lastVariantLevels = { spw3, mn4 };

    if (spw3 > 0) {
        variantIndex.style.display = "flex";
        variantList.innerHTML = "";

        let shinyProb = (0.1 + mn4 * 0.01) * 100;
        let glowingProb = (0.01 + mn4*0.005)*100;
        addVariantItem("Shiny", "x2 Money", shinyProb.toFixed(2) + "%", "shiny");
        addVariantItem("Glowing", "x5 Money", glowingProb.toFixed(2) + "%", "glowing");
        if (mn4 >= 4) {
            addVariantItem("Rainbow", "x50 Money", "0.15%", "rainbow");
        }
    } else {
        variantIndex.style.display = "none";
    }
}

function addVariantItem(name, multiplier, probability, variantType) {
    const variantList = document.getElementById("variantList");
    const slot = document.createElement("div");
    slot.className = "variantSlot";
    
    const canvas = document.createElement("canvas");
    canvas.className = "variantSlotIcon";
    canvas.width = 64;
    canvas.height = 64;
    
    const info = document.createElement("div");
    info.className = "variantSlotInfo";
    
    const nameEl = document.createElement("p");
    nameEl.className = "variantSlotName";
    nameEl.innerText = name;
    
    const descEl = document.createElement("p");
    descEl.className = "variantSlotDesc";
    descEl.innerText = `${multiplier} (${probability})`;
    
    info.appendChild(nameEl);
    info.appendChild(descEl);
    slot.appendChild(canvas);
    slot.appendChild(info);
    variantList.appendChild(slot);

    drawVariantPreview(canvas, variantType);
}

function drawVariantPreview(canvas, variant) {
    const ctx = canvas.getContext('2d');
    const centerX = 32;
    const centerY = 32;
    const radius = 15;

    function renderFrame() {
        if (!document.body.contains(canvas)) return; 
        
        ctx.clearRect(0, 0, 64, 64);
        ctx.save();
        ctx.translate(centerX, centerY);

        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fillStyle = "#bbbbbb";
        ctx.fill();
        ctx.strokeStyle = "#888";
        ctx.lineWidth = 1;
        ctx.stroke();

        if (variant === "shiny") {
                let gradient = ctx.createRadialGradient(0, 0, radius * 0.5, 0, 0, radius * 1.5);
                gradient.addColorStop(0, "rgba(255, 255, 255, 0.4)");
                gradient.addColorStop(0.2, "rgba(255, 255, 150, 0.25)");
                gradient.addColorStop(1, "rgba(255, 255, 200, 0)");
                
                ctx.fillStyle = gradient;
                ctx.globalCompositeOperation = 'lighter';
                ctx.beginPath();
                ctx.arc(0, 0, radius * 2, 0, 2 * Math.PI);
                ctx.fill();
                ctx.fillStyle = "white";
                ctx.globalCompositeOperation = 'source-over';
        } else if (variant === "glowing") {
            let pulse = Math.sin(Date.now() / 300) * 3;
            ctx.globalCompositeOperation = 'lighter';
            ctx.shadowBlur = 15 + pulse;
            ctx.shadowColor = "rgba(0, 100, 255, 1)";
            ctx.strokeStyle = "rgba(0, 150, 255, 0.8)";
            ctx.lineWidth = 3;
            ctx.stroke();
            
            ctx.beginPath();
            ctx.arc(0, 0, radius + 3 + pulse, 0, 2 * Math.PI);
            ctx.strokeStyle = "rgba(0, 150, 255, 0.5)";
            ctx.lineWidth = 1.5;
            ctx.stroke();
        } else if (variant === "rainbow") {
            let time = Date.now() / 1000;
            let hue = (Date.now() / 5) % 360;
            ctx.globalCompositeOperation = 'lighter';

            let innerGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
            innerGrad.addColorStop(0, `hsla(${hue}, 100%, 80%, 0.5)`);
            innerGrad.addColorStop(1, `hsla(${(hue + 240) % 360}, 100%, 50%, 0.1)`);
            ctx.fillStyle = innerGrad;
            ctx.beginPath();
            ctx.arc(0, 0, radius, 0, Math.PI * 2);
            ctx.fill();
            
            let outerGrad = ctx.createRadialGradient(0, 0, radius, 0, 0, radius * 2);
            outerGrad.addColorStop(0, `hsla(${hue}, 100%, 60%, 0.4)`);
            outerGrad.addColorStop(1, "transparent");
            ctx.fillStyle = outerGrad;
            ctx.beginPath();
            ctx.arc(0, 0, radius * 2, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
        requestAnimationFrame(renderFrame);
    }
    renderFrame();
}

function changeNotation() {
    let formats = ["standard", "scientific", "standardLong"];
    let index = formats.indexOf(game.numberFormat);
    game.numberFormat = formats[(index + 1) % formats.length];
    updateVisuals();
    updateText();
}

function recalcCurrentUpgrades() {
    // If currentUpgrades contains any non-zero value, assume it's already set (or partially set).
    // But to be safe for existing saves that might have 0s, we check if all are 0.
    // However, a new player also has all 0s. 
    // We can just forcefully recalc based on costs. The costs are the source of truth.
    
    // Indexes:
    // 0: Money (x1.7)
    // 1: Luck (x2)
    // 2: Diamond Chance (x5)
    // 3,4,5,6: Interval 1-4
    // 7,8,9,10: Luck 1-4
    // 11,12,13: Interval 5-7
    // 14,15,16: Luck 5-7

    const baseCosts = [50, 100, 500, 250, 1500, 25000, 2000, 8000, 75000, 1e10, 1e9, 5e15, 2.5e15, 1e20, 1e22, 1e38, 1e33];
    
    // Helper for log base
    const getLevels = (current, base, mult) => Math.round(Math.log(current/base) / Math.log(mult));
    if (game.upgradeCosts[0] > baseCosts[0]) game.currentUpgrades[0] = getLevels(game.upgradeCosts[0], baseCosts[0], 1.7);
    if (game.upgradeCosts[1] > baseCosts[1]) game.currentUpgrades[1] = getLevels(game.upgradeCosts[1], baseCosts[1], 2);
    if (game.upgradeCosts[2] > baseCosts[2]) game.currentUpgrades[2] = getLevels(game.upgradeCosts[2], baseCosts[2], 5);
    for (let i = 1; i <= 7; i++) {
        // Interval Index mapping:
        // Spawner 1: 3
        // Spawner 2: 4
        // Spawner 3: 5
        // Spawner 4: 6
        // Spawner 5: 11
        // Spawner 6: 12
        // Spawner 7: 15
        let intIdx = (i <= 4) ? (2 + i) : (i == 5 ? 11 : (i == 6 ? 12 : 15));
        let intMult = 2.5 + i * 0.25;
        if (game.upgradeCosts[intIdx] > baseCosts[intIdx]) {
            game.currentUpgrades[intIdx] = getLevels(game.upgradeCosts[intIdx], baseCosts[intIdx], intMult);
        }

        // Luck Index mapping:
        // Spawner 1: 7
        // Spawner 2: 8
        // Spawner 3: 9
        // Spawner 4: 10
        // Spawner 5: 13
        // Spawner 6: 14
        // Spawner 7: 16
        let luckIdx = (i <= 4) ? (6 + i) : (i == 5 ? 13 : (i == 6 ? 14 : 16));
        if (game.upgradeCosts[luckIdx] > baseCosts[luckIdx]) {
            game.currentUpgrades[luckIdx] = getLevels(game.upgradeCosts[luckIdx], baseCosts[luckIdx], 4);
        }
    }
}

function changeDifficulty() {
    let val = document.getElementById("difficultySelect").value;
    game.difficulty = val;
    game.rebBaseCost = 2000
    game.rebScaling = 3.5
    if (game.difficulty == "orig") {
        game.rebBaseCost = 5000
    }
    if (game.difficulty == "easy") {
        game.rebScaling = 3.46
    }
    if (game.difficulty == "baby") {
        game.rebScaling = 3.37
    }
    if (game.difficulty == "hard") {
        game.rebBaseCost = 10000
        game.rebScaling = 3.53
    }
    if (game.difficulty == "extreme") {
        game.rebBaseCost = 25000
        game.rebScaling = 3.56
    }
}



// sfxes

function setConfirmationPreference(key, enabled) {
    game[key] = enabled;
    save();
}

function setAutoExitWeather(enabled) {
    game.autoExitWeather = enabled;
    save();
}

function setShowProgressBars(enabled) {
    game.showProgressBars = enabled;
    updateProgressBars();
    save();
}

function setRebirthProgressScale(logarithmic) {
    game.rebirthProgressLogarithmic = !!logarithmic;
    const setting = document.getElementById("rebirthProgressLogToggleSettings");
    if (setting) setting.checked = game.rebirthProgressLogarithmic;
    updateProgressBars();
    save();
}

function setProgressionAnimation(type, enabled) {
    const key = type === "tier" ? "tierAnimationEnabled" : "rebirthAnimationEnabled";
    game[key] = !!enabled;
    save();
}

function setAutoPotionEnabled(enabled) {
    game.autoPotionEnabled = enabled;
    save();
}

function showActionConfirmation(action, message) {
    pendingConfirmAction = action;
    document.getElementById("actionConfirmMessage").innerText = message;
    document.getElementById("actionConfirmModal").hidden = false;
}

function cancelPendingAction() {
    pendingConfirmAction = null;
    document.getElementById("actionConfirmModal").hidden = true;
}

function confirmPendingAction() {
    const action = pendingConfirmAction;
    cancelPendingAction();
    if (action === "rebirth") performRebirth();
    if (action === "tier") performTier();
    if (action === "resetBoostWeatherCostsQp") resetBoostWeatherCosts("qp");
    if (action === "resetBoostWeatherCostsRebirth") resetBoostWeatherCosts("rebirth");
}

document.addEventListener('keydown', (event) => {
    const tagName = event.target && event.target.tagName;
    if (event.repeat || !document.getElementById("actionConfirmModal").hidden || !document.getElementById("resetBoostWeatherCostsChoiceModal").hidden || tagName === 'INPUT' || tagName === 'TEXTAREA' || tagName === 'SELECT' || event.target.isContentEditable) return;

    const digitMatch = /^(?:Digit|Numpad)([1-7])$/.exec(event.code || "");
    if (digitMatch && event.shiftKey && !event.ctrlKey && !event.altKey && !event.metaKey) {
        event.preventDefault();
        const spawner = Number(digitMatch[1]);
        if (spawner <= game.spawnersUnlocked) decreaseInterval(spawner);
        return;
    }
    if (digitMatch && event.ctrlKey && !event.shiftKey && !event.altKey && !event.metaKey) {
        event.preventDefault();
        const spawner = Number(digitMatch[1]);
        if (spawner <= game.spawnersUnlocked) increaseSpawnerLuck(spawner);
        return;
    }
    if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;

    if (event.key === 'r' || event.key === 'R') {
        if (game.mechanicsUnlocked >= 1) rebirth();
    } else if (event.key === 'w' || event.key === 'W') {
        if (game.mechanicsUnlocked >= 5) rollWeather();
    } else if (event.key === '1') {
        increaseMultiplier();
    } else if (event.key === '2') {
        increaseLuck();
    } else if (event.key === '3') {
        increaseDiamondChance();
    }
});
