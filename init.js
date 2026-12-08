let game
let currentOrbs = 0
let currentOrbsSuper = 0

function reset() {
    game = {
        money: new Decimal(0),
        totalMoney: new Decimal(0),
        moneyMultiplier: new Decimal(1),
        highestRarity: 0,
        raritiesDisplayed: 0,
        diamonds: 0,
        totalDiamonds: 0,
        diamondChance: 0.01,
        spawnIntervals: [1000, 2000, 4000, 10000, 50000, 100000, 180000],
        baseLuck: new Decimal(1),
        baseLuckCap: new Decimal(1),
        totalLuck: new Decimal(1),
        bestLuck: new Decimal(1),
        rebBaseCost: 5000,
        weatherpts: 0,
        resetlog: {},
        newraritylog: {},
        mostValuableOrb: {value: new Decimal(0), variant: "normal", slotMulti: 1, rarity: 1},
        rebScaling: 3.5,
        spawnerLuck: [1, 1.5, 2.5, 10, 100, 1000, 25000].map(value => new Decimal(value)),
        numberFormat: "standard",
        upgradeCosts: [50, 100, 500, 250, 1500, 25000, 2000, 8000, 75000, 1e10, 1e9, 5e15, 2.5e15, 1e20, 1e22, 1e38, 1e33], // for spawners and first few ups
        newUpgCosts: [200], // for diamonds
        extUpgCosts: [1e33, 10000, 10, 500000], // for TPgain ups
        QUpgCosts: [40], // for QPgain ups
        weatherUpCosts: [0.8,1,3], // ID 0: Roll for Weather (Round([X+2]/3)), ID 1: Unlock new weather (Base 1, X*2 for each, only 1 weather unlocked at base), ID 2: Money Boost (Base 3, round(X*1.5) for each)
        diamondLuck: new Decimal(1),
        diamondMult: 1,
        weatherMoney: 1,
        weatherUnlocked: 1,
        weatherRolled: 0,
        weatherLuckLevel: 0,
        weatherLuckMultiplier: 1,
        ropValue: new Decimal(1),
        ropLog10: new Decimal(0),
        ropMoneyMultiplier: new Decimal(1),
        ropAwardedTP: 0,
        weatherStacks: Array.from({length: 10}, () => []),
        passiveWeatherStacks: Array.from({length: 20}, () => []),
        weatherGainMult: { allStats: 1, money: 1, diamonds: 1, diamondChance: 1, weatherPoints: 1, weatherPower: 1, automationPoints: 1, obtained: 1 },
        passiveWeatherCooldown: 180,
        passiveWeatherRollsThisTier: 0,
        autoExitWeather: false,
        autoPotionEnabled: false,
        showProgressBars: true,
        rebirthProgressLogarithmic: false,
        rebirthAnimationEnabled: true,
        tierAnimationEnabled: true,
        tutorialStep: 0,
        tutorialVersion: 1,
        tutorialCollapsed: false,
        PWU: 0,
        ttlOrbSpawn: new Decimal(0),
        spawnersUnlocked: 1, 
        boostTimes: [0,0,0,0],
        weatherMult: [1,1,1],
        hideInfinity: false,
        showBaseRarity: false,
        confirmRebirth: true,
        confirmTier: true,
        rarityIndexSpawner: 1,
        targetRarityId: null,
        ignoreSpawnerLuck: false,
        boostsUnlocked: false,
        ORActive: false,
        rebirthUnlocked: false,
        tierUnlocked: false,
        orbsObtained: Array.from({length: 99}, () => new Decimal(0)),
        currentUpgrades: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
        timePlayed: 0,
        accurateTimePlayed: 0,
        timeSpentinTier: 0,
        timeSpentinReb: 0,
        mechanicsUnlocked: 0,
        rebirths: 0,
        weatherDuration: Array(10).fill(0),
        weatherRollCooldown: 0,
        weatherChances: [1,0,0,0,0,0,0,0,0,0],
        difficulty: "orig",
        tiers: 0,
        boostData: {
            1: { baseCost: 25, increment: 15, uses: 0 },
            2: { baseCost: 250, increment: 100, uses: 0 },
            3: { baseCost: 25, increment: 15, uses: 0 },
            4: { baseCost: 250, increment: 100, uses: 0 },
            5: { baseCost: 500, increment: 100, uses: 0 },
            6: { baseCost: 250, increment: 50, uses: 0 },
        },
        skillTreeUpgs: {
            max: { 
                name: "Max Buy",
                upgrades: [
                    { id: "MAX-1", name: "Buy Max Main", desc: "Add a button to Buy Max main Upgrades", cost: 1, req: null },
                    { id: "MAX-2", name: "Buy Max Spawner", desc: "Add a button to Buy Max Individual Spawner Upgrades", cost: 1, req: null },
                    { id: "MAX-3", name: "Buy Max Rebirth", desc: "Add a toggle to buy max Rebirths (VERY OP)", cost: 3, req: ["MAX-1", "MAX-2"] },
                    { id: "MAX-4", name: "One button for all", desc: "Add a button to buy max all Spawner Upgrades", cost: 1, req: ["MAX-2"] },
                    { id: "MAX-5", name: "I'm too lazy", desc: "The 'One button for all' button also buys main upgrades?", cost: 1, req: ["MAX-3", "MAX-4"] },
                ],
                bought: [0,0,0,0,0], 
                unlocked:[true,true,true,true, false], 
            },
            rless: { 
                name: "Reset Less",
                upgrades: [
                    { id: "RL-1", name: "Keep Upgrades", desc: "Keep % of Upgrade Levels on Rebirth", levels: [35, 60, 76, 82, 90], costs: [1, 1, 2, 2, 3], req: null },
                    { id: "RL-2", name: "Faster Recovery", desc: "If your Current Luck is less than your Best Luck, increase Luck", levels: [1, 2, 3, 4, 6], costs: [1, 1, 1, 1, 3], req: null }, // levels multiply to the formula (log2(lg(Luck))*0.05)
                    { id: "RL-3", name: "Rebirth Keeper", desc: "Keep % of Rebirths on Tier", levels: [30, 55, 72, 84, 88, 96], costs: [1, 1, 2, 3, 2, 5], req: null },
                    { id: "RL-4", name: "Rebirth Booster", desc: "Allow you to keep your boost times on Rebirth", cost: 1, req: null },
                    { id: "RL-5", name: "Weather $$$", desc: "Allow you to keep the 'Weather Money' upgrade on Tier", cost: 2, req: null }
                ],
                bought: [0,0,0,0,0], 
                unlocked:[true,true,true,true,false], 
            },
            boost: { 
                name: "Boosts++",
                upgrades: [
                    { id: "BST-1", name: "Efficient Boosts", desc: "5min x2 Money and Luck boosts are 150 Diamonds cheaper. ALL x2 Money and Luck boosts are also 20% less scaled.", cost: 1, req: null },
                    { id: "BST-2", name: "Easy Dupe", desc: "Duplicate boost cost is halved", cost: 1, req: null },
                    { id: "BST-3", name: "Obstacle Remover", desc: "Unlock a new boost to remove some obstacles. The second level strengthens it.", max: 2, costs: [1, 2], req: null },
                    { id: "BST-4", name: "The longer ones grow longer!", desc: "Increase the duration of the 5-minute x2 Money and Luck boosts by 1 minute per level", max: 5, costs: [2, 2, 2, 2, 2], req: null },
                    { id: "BST-5", name: "Weather Extender", desc: "Somehow you have the power of gods to extend weather duration. +10s/upgrade.", max: 3, costs: [1,1,1], req: null }
                ],
                bought: [0,0,0,0,0], 
                unlocked:[true,true,true,true, false], 
            },
            main: { 
                name: "Main Multipliers",
                upgrades: [
                    { id: "MN-1", name: "Cash Flow", desc: "x1.07 Money", cost: 1, req: null, infinite: true },
                    { id: "MN-2", name: "Lucky Power", desc: "x1.1 Luck", cost: 1, req: null, infinite: true },
                    { id: "MN-3", name: "Gem Finder", desc: "x1.05 Diamonds", cost: 1, req: null, infinite: true },
                    { id: "MN-4", name: "Glimmering", desc: "+1% Shiny chance and +0.5% Glowing chance, unlock a new variant on 4th buy", cost: 1, req: ["SPW-3"], infinite: true },
                    { id: "MN-5", name: "THE ULTIMATE UPGRADE", desc: "Steep cost. Though: x1.15 Rarity Luck (v0.9), /2 Rebirth Cost, x1.3 Luck", max: 2, costs: [7, 10], req: null }
                ],
                bought: [0,0,0,0,0], 
                unlocked: [true, true, true, true,false], 
            },
            spawner: {
                name: "Spawner Upgrades",
                upgrades: [
                    { id: "SPW-1", name: "New Spawner", desc: "Unlock 1 new Spawner", cost: 1, req: null, max: 2 },
                    { id: "SPW-2", name: "Orb Capacity", desc: "+20 Base Spawn Cap, +2 Super Spawn Cap", levels: [20, 40, 60, 80], costs: [1, 1, 2, 3], req: null, max: 4 },
                    { id: "SPW-3", name: "Orb Variants", desc: "Unlock Orb Variants (recommended to get)", cost: 2, req: null },
                    { id: "SPW-4", name: "Double Drop", desc: "+10% Chance to double-drop", cost: 1, req: null, max: 10 },
                    { id: "SPW-5", name: "Size Down", desc: "Decrease Orb size by 5% per level, so it can flow through the course easier!", max: 5, costs: [1,1,2,3,4], req: null }
                ],
                bought: [0,0,0,0,0], 
                unlocked: [true,true,true,true,false], 
            },
        },
        inSkillTree: false,
        maxTP: 0,
        spentTP: 0,
        currentTP: 0,
        maxQP: 0,
        moneyHistory: [],
        diamondHistory: [],
        moneyAvgRate: new Decimal(0),
        diamondAvgRate: 0,
        currentQP: 0,
        qpRefunded: false,
        qpRespecsAvailable: 0,
        qpMaxPenalty: 0,
        weatherPower: 0,
        weatherChance: 0,
        spawnCap: 50,
        superSpawnCap: 10,
        automationpts: 0,
        automation: {
            levels: [0, 0, 0, 0, 0], // AUTO 1-5
            timers: [0, 0], // AUTO 1-2 current time
            scales: [1.8 + Math.random() * 0.1, 1.8 + Math.random() * 0.1], // random scaling factor for AUTO 1-2
            enabled: [true, true], // AUTO 1-2
        }
    };
    document.getElementById("boosts").style.display = "none"
    document.getElementById("rebirth").style.display = "none"
    document.getElementById("tier").style.display = "none"
    document.getElementById("weather").style.display = "none";

    document.getElementById("unlockBoostsButton").style.display = "none"
    document.getElementById("unlockRebirthButton").style.display = "inline-block"
    document.getElementById("unlockTierButton").style.display = "none"
    document.getElementById("unlockRBM").style.display = "none"
    document.getElementById("unlockWeatherButton").style.display = "none"

}

function getSTUpAmt(id) {
    if (!game || !game.skillTreeUpgs) return 0;
    for (const cat in game.skillTreeUpgs) {
        const catData = game.skillTreeUpgs[cat];
        if (!catData.upgrades) continue;
        const index = catData.upgrades.findIndex(u => u.id === id);
        if (index !== -1) return catData.bought[index];
    }
    return 0;
}

// Initialize the object immediately so other files can see it
reset();
